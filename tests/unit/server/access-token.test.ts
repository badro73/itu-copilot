import { afterEach, describe, expect, it } from "vitest";
import { accessToken, configuredAccessCode, isValidToken } from "@/server/access/access-token";

describe("access code", () => {
  afterEach(() => {
    delete process.env.ACCESS_CODE;
  });

  it("is off when no code is configured", () => {
    expect(configuredAccessCode()).toBeNull();
  });

  it("reads the configured code", () => {
    process.env.ACCESS_CODE = " demo-2026 ";
    expect(configuredAccessCode()).toBe("demo-2026");
  });

  it("accepts only the token of the right code", async () => {
    const token = await accessToken("demo-2026");
    expect(token).toMatch(/^[0-9a-f]{64}$/);
    expect(await isValidToken(token, "demo-2026")).toBe(true);
    expect(await isValidToken(token, "other")).toBe(false);
    expect(await isValidToken(undefined, "demo-2026")).toBe(false);
  });
});
