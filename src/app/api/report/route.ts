import { createTextStreamResponse } from "ai";
import { REPORT_META_HEADER } from "@/shared/reports/report-options";
import { draftReport } from "@/server/modules/reports/draft-report";
import { readReportRequest } from "@/server/modules/reports/report-request";
import { handle } from "@/server/http/handle";

export const maxDuration = 120;

export const POST = handle("reports", async (request) => {
  const { meta, stream } = draftReport(await readReportRequest(await request.formData()));
  return createTextStreamResponse({
    stream,
    headers: { [REPORT_META_HEADER]: encodeURIComponent(JSON.stringify(meta)) },
  });
});
