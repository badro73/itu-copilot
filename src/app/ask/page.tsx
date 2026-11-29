import { Suspense } from "react";
import { AskPage } from "@/features/ask/components/AskPage";

export default function Page() {
  return (
    <Suspense>
      <AskPage />
    </Suspense>
  );
}
