import { HttpError } from "./http-error";

export function errorResponse(error: unknown, scope: string): Response {
  if (error instanceof HttpError) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  console.error(`[${scope}]`, error);
  return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}

export const noContent = () => new Response(null, { status: 204 });
