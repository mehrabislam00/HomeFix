import { betterAuth } from "better-auth";
import { getOAuthState } from "better-auth/api";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { after } from "next/server";
import {
  assertProductionHttpsUrl,
  backendApiBaseUrl,
} from "@/lib/server-api-config";

const uri = process.env.MONGODB_URI;
const username = process.env.MONGODB_USERNAME;
const password = process.env.MONGODB_PASSWORD;
const betterAuthUrl = process.env.BETTER_AUTH_URL;

assertProductionHttpsUrl("BETTER_AUTH_URL", betterAuthUrl);

if (!uri || !username || !password) {
  throw new Error("MONGODB_URI, MONGODB_USERNAME, and MONGODB_PASSWORD must be configured.");
}

const globalForMongo = globalThis as typeof globalThis & {
  homeFixMongoClient?: MongoClient;
  homeFixMongoConnection?: Promise<MongoClient>;
};
const client =
  globalForMongo.homeFixMongoClient ??
  new MongoClient(uri, {
    auth: { username, password },
    maxPoolSize: 5,
    maxConnecting: 2,
    minPoolSize: 0,
    maxIdleTimeMS: 60_000,
    serverSelectionTimeoutMS: 8_000,
    connectTimeoutMS: 8_000,
  });
globalForMongo.homeFixMongoClient = client;
export const db = client.db("HomeFix_DB");

export function connectMongo() {
  const cachedConnection = globalForMongo.homeFixMongoConnection;
  if (cachedConnection) return cachedConnection;

  const connection = client.connect().catch((error: unknown) => {
    if (globalForMongo.homeFixMongoConnection === connection) {
      globalForMongo.homeFixMongoConnection = undefined;
    }
    throw error;
  });
  globalForMongo.homeFixMongoConnection = connection;
  return connection;
}

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
type RegistrationRole = "customer" | "technician";

function isRegistrationRole(role: unknown): role is RegistrationRole {
  return role === "customer" || role === "technician";
}

if (Boolean(googleClientId) !== Boolean(googleClientSecret)) {
  throw new Error("GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must be configured together.");
}

function createAuth() {
  return betterAuth({
    baseURL: betterAuthUrl,
    socialProviders:
      googleClientId && googleClientSecret
        ? {
            google: {
              clientId: googleClientId,
              clientSecret: googleClientSecret,
            },
          }
        : {},
    emailAndPassword: {
      enabled: true,
    },
    user: {
      additionalFields: {
        role: {
          type: ["customer", "technician", "admin"],
          input: true,
          defaultValue: "customer",
        },
        phone: {
          type: "string",
          required: false,
          input: true,
        },
        area: {
          type: "string",
          required: false,
          input: true,
        },
        bio: {
          type: "string",
          required: false,
          input: true,
        },
      },
    },
    databaseHooks: {
      user: {
        create: {
          async before(user) {
            const oauthState = await getOAuthState<{ role?: unknown }>();
            if (oauthState?.role !== undefined) {
              if (!isRegistrationRole(oauthState.role)) return false;
              return { data: { ...user, role: oauthState.role } };
            }

            if (user.role === undefined) {
              return { data: { ...user, role: "customer" } };
            }
            if (!isRegistrationRole(user.role)) return false;
          },
          async after(user) {
            if (!isRegistrationRole(user.role)) return;
            const secret = process.env.HOMEFIX_PAYMENT_API_SECRET;
            if (!secret) {
              console.error(
                "Registration notification is not configured: HOMEFIX_PAYMENT_API_SECRET is missing."
              );
              return;
            }
            after(async () => {
              try {
                const response = await fetch(
                  `${backendApiBaseUrl()}/notifications/user-registered`,
                  {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      "x-homefix-notification-secret": secret,
                    },
                    body: JSON.stringify({ userId: user.id }),
                    cache: "no-store",
                    signal: AbortSignal.timeout(4_000),
                  }
                );
                if (!response.ok) {
                  console.error(
                    `Registration notification request failed with HTTP ${response.status}.`
                  );
                }
              } catch (error) {
                console.error("Unable to send the registration notification.", error);
              }
            });
          },
        },
        update: {
          async before(user) {
            if ("role" in user) return false;
          },
        },
      },
    },
    database: mongodbAdapter(db, {
      client,
    }),
  });
}

const globalForAuth = globalThis as typeof globalThis & {
  homeFixAuth?: Promise<ReturnType<typeof createAuth>>;
};

export function getAuth() {
  const cachedAuth = globalForAuth.homeFixAuth;
  if (cachedAuth) return cachedAuth;

  const auth = connectMongo().then(createAuth).catch((error: unknown) => {
    if (globalForAuth.homeFixAuth === auth) {
      globalForAuth.homeFixAuth = undefined;
    }
    throw error;
  });
  globalForAuth.homeFixAuth = auth;
  return auth;
}