import { getAuth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export async function GET(request: Request) {
  const handlers = toNextJsHandler(await getAuth());
  return handlers.GET(request);
}

export async function POST(request: Request) {
  const handlers = toNextJsHandler(await getAuth());
  return handlers.POST(request);
}