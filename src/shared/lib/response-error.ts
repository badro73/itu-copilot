const FALLBACK = "Something went wrong. Please try again.";
const TOO_LARGE = "The request is too big for the online demo. Try a smaller file.";

export async function responseError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? FALLBACK;
  } catch {
    return response.status === 413 ? TOO_LARGE : FALLBACK;
  }
}
