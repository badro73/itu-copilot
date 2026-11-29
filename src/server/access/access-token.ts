export const ACCESS_COOKIE = "itu_copilot_access";
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 30;

export function configuredAccessCode(): string | null {
  return process.env.ACCESS_CODE?.trim() || null;
}

export async function accessToken(code: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`itu-copilot:${code}`));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function isValidToken(token: string | undefined, code: string): Promise<boolean> {
  return Boolean(token) && token === (await accessToken(code));
}
