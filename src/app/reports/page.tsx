import { Suspense } from "react";
import { ReportPage } from "@/features/reports/components/ReportPage";

export default function Page() {
  return (
    <Suspense>
      <ReportPage />
    </Suspense>
  );
}
