import { describe, expect, it } from "vitest";
import { readableShare } from "@/features/reports/lib/document-share";
import { linkPages } from "@/features/reports/lib/link-pages";
import { reportFileName } from "@/features/reports/lib/report-file-name";
import { DEFAULT_SETTINGS, hasSource, toFormData } from "@/features/reports/lib/report-settings";

describe("report page links", () => {
  it("links (p. N) to the PDF page", () => {
    expect(linkPages("Fact (p. 12).", "https://itu.int/a.pdf")).toBe("Fact ([p. 12](https://itu.int/a.pdf#page=12)).");
  });

  it("leaves the text alone without a URL", () => {
    expect(linkPages("Fact (p. 12).", "")).toBe("Fact (p. 12).");
  });
});

describe("report helpers", () => {
  it("makes a safe file name", () => {
    expect(reportFileName("UN Activities on AI (2023).pdf", "key-points")).toBe("UN-Activities-on-AI-2023--key-points.md");
  });

  it("says how much of a long document will be read", () => {
    expect(readableShare(100_000)).toBeNull();
    expect(readableShare(800_000)).toBe(50);
  });

  it("needs a document or a file", () => {
    expect(hasSource(DEFAULT_SETTINGS)).toBe(false);
    expect(hasSource({ ...DEFAULT_SETTINGS, title: "Constitution" })).toBe(true);
  });

  it("sends the title for an ITU document", () => {
    const form = toFormData({ ...DEFAULT_SETTINGS, title: "Constitution", language: "French" });
    expect([form.get("title"), form.get("language"), form.get("file")]).toEqual(["Constitution", "French", null]);
  });
});

describe("upload size", () => {
  it("refuses files above the online limit", async () => {
    const { isTooBig, MAX_UPLOAD_BYTES } = await import("@/shared/reports/report-options");
    expect(isTooBig(new File([new Uint8Array(MAX_UPLOAD_BYTES + 1)], "big.pdf"))).toBe(true);
    expect(isTooBig(new File([new Uint8Array(1000)], "small.pdf"))).toBe(false);
  });

  it("explains a 413 from the hosting platform", async () => {
    const { responseError } = await import("@/shared/lib/response-error");
    const message = await responseError(new Response("Request Entity Too Large", { status: 413 }));
    expect(message).toContain("too big");
  });
});
