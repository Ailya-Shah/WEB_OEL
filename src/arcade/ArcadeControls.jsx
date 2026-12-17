import { motion } from 'framer-motion';
import { ArrowDownWideNarrow, Crosshair, Trash2 } from 'lucide-react';

function ControlBtn({ active, children, ...props }) {
  return (
    <button
      {...props}
      className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition active:scale-95 ${
        active ? 'border-cyan-300/60 bg-cyan-400/15 text-cyan-200' : 'border-white/10 bg-white/5 text-violet-200 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );
}

export default function ArcadeControls({ filter, setFilter, counts, sortByPriority, setSortByPriority, onFocus, onClearDone }) {
  const options = [
    ['all', 'All', counts.all],
    ['active', 'Active', counts.active],
    ['done', 'Done', counts.done],
  ];

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <div className="flex rounded-xl border border-white/10 bg-white/5 p-1" role="tablist" aria-label="Filter tasks">
        {options.map(([key, label, count]) => (
          <button
            key={key}
            role="tab"
            aria-selected={filter === key}
            onClick={() => setFilter(key)}
            className="relative z-10 rounded-lg px-3 py-1.5 text-sm font-medium"
          >
            {filter === key && (
              <motion.span
                layoutId="filterPill"
                className="absolute inset-0 -z-10 rounded-lg bg-linear-to-r from-fuchsia-500 to-violet-600"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            {label} <span className="opacity-70">{count}</span>
          </button>
        ))}
      </div>

      <ControlBtn active={sortByPriority} aria-pressed={sortByPriority} onClick={() => setSortByPriority(!sortByPriority)}>
        <ArrowDownWideNarrow size={16} /> Priority
      </ControlBtn>
      <ControlBtn onClick={onFocus} title="Pick a random task to do now">
        <Crosshair size={16} /> Focus
      </ControlBtn>
      <ControlBtn onClick={onClearDone} disabled={!counts.done}>
        <Trash2 size={16} /> Clear done
      </ControlBtn>
    </div>
  );
}
