import { Suspense } from "react";
import { AccessPage } from "@/features/access/components/AccessPage";

export default function Page() {
  return (
    <Suspense>
      <AccessPage />
    </Suspense>
  );
}
