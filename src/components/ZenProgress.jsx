// The only trace of gamification in Zen mode: one thin, quiet progress bar.
export default function ZenProgress({ done, total }) {
  if (!total) return null;
  const pct = Math.round((done / total) * 100);

  return (
    <div className="mb-6" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${done} of ${total} tasks done`}>
      <div className="h-1 w-full overflow-hidden rounded-full bg-stone-200">
        <div className="h-full rounded-full bg-stone-700 transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1.5 text-right text-xs text-stone-400">{done}/{total}</p>
    </div>
  );
}
