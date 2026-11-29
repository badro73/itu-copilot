const FALLBACK = "Something went wrong. Please try again.";

export async function responseError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? FALLBACK;
  } catch {
    return FALLBACK;
  }
}
