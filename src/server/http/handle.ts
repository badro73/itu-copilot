import { errorResponse } from "./responses";

type Handler<Context> = (request: Request, context: Context) => Promise<Response>;

export function handle<Context = unknown>(scope: string, handler: Handler<Context>): Handler<Context> {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      return errorResponse(error, scope);
    }
  };
}
