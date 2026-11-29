import { cookies } from "next/headers";
import { z } from "zod";
import { ACCESS_COOKIE, ACCESS_MAX_AGE, accessToken, configuredAccessCode } from "@/server/access/access-token";
import { handle } from "@/server/http/handle";
import { HttpError } from "@/server/http/http-error";
import { noContent } from "@/server/http/responses";
import { readJson, validate } from "@/server/http/validate";

const accessSchema = z.object({ code: z.string().trim().min(1, "Enter the access code.") });

export const POST = handle("access", async (request) => {
  const { code } = validate(accessSchema, await readJson(request));
  const expected = configuredAccessCode();
  if (expected && code !== expected) throw new HttpError(401, "Wrong access code.");
  (await cookies()).set(ACCESS_COOKIE, await accessToken(code), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: ACCESS_MAX_AGE,
    path: "/",
  });
  return noContent();
});
