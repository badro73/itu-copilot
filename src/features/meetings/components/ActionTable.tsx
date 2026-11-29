import type { DeepPartial } from "ai";
import { NOT_STATED, type MeetingNotes } from "@/shared/meetings/meeting-schema";
import { isNotStated } from "../lib/notes-status";

type Action = DeepPartial<MeetingNotes["actions"][number]> | undefined;

function Value({ value }: { value?: string }) {
  if (!value) return <span className="text-slate-300">…</span>;
  if (!isNotStated(value)) return <>{value}</>;
  return <span className="rounded bg-amber-50 px-1.5 py-0.5 text-xs text-amber-800">{NOT_STATED}</span>;
}

export function ActionTable({ actions }: { actions: Action[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-xs uppercase text-slate-500">
          <tr>
            <th className="pb-2 pr-4 font-medium">Task</th>
            <th className="pb-2 pr-4 font-medium">Owner</th>
            <th className="pb-2 font-medium">Due</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-700">
          {actions.map((action, index) => (
            <tr key={index} className="align-top">
              <td className="py-2 pr-4">{action?.task ?? "…"}</td>
              <td className="whitespace-nowrap py-2 pr-4">
                <Value value={action?.owner} />
              </td>
              <td className="whitespace-nowrap py-2">
                <Value value={action?.due} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
