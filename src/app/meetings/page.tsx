import { Suspense } from "react";
import { MeetingPage } from "@/features/meetings/components/MeetingPage";

export default function Page() {
  return (
    <Suspense>
      <MeetingPage />
    </Suspense>
  );
}
