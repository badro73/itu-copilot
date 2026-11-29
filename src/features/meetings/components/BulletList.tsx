type Props = { items?: Array<string | undefined>; empty: string };

export function BulletList({ items, empty }: Props) {
  const clean = (items ?? []).filter((item): item is string => Boolean(item));
  if (clean.length === 0) return <p className="text-sm text-slate-500">{empty}</p>;
  return (
    <ul className="list-disc space-y-1.5 pl-5 text-slate-700">
      {clean.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
