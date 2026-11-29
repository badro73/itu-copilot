"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { responseError } from "@/shared/lib/response-error";
import { Button } from "@/shared/ui/Button";
import { ErrorNotice } from "@/shared/ui/ErrorNotice";

function safeNext(next: string | null): string {
  return next?.startsWith("/") && !next.startsWith("//") ? next : "/";
}

export function AccessForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const response = await fetch("/api/access", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code }),
    });
    setBusy(false);
    if (response.ok) router.replace(next);
    else setError(await responseError(response));
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <label htmlFor="code" className="block text-sm font-medium text-brand-900">
        Access code
      </label>
      <input
        id="code"
        type="password"
        autoComplete="off"
        value={code}
        onChange={(event) => setCode(event.currentTarget.value)}
        className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-brand-600"
      />
      {error && <ErrorNotice>{error}</ErrorNotice>}
      <Button type="submit" disabled={busy || !code.trim()} className="w-full">
        Enter
      </Button>
    </form>
  );
}
