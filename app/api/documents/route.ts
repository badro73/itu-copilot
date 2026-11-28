import { listDocuments } from "@/lib/documents";

/** List of the ITU documents available for the Report Drafter. */
export async function GET() {
  try {
    return Response.json(await listDocuments());
  } catch (error) {
    console.error("[documents] error:", error);
    return Response.json([], { status: 500 });
  }
}
