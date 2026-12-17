import { useState, useRef, useEffect } from 'react';
import { Check, X, Pencil } from 'lucide-react';
import { XP_BY_PRIORITY } from '../hooks/useGamification';

const STYLE = {
  low:    { border: 'border-cyan-400/40',   chip: 'bg-cyan-400/15 text-cyan-300',     glow: 'shadow-[0_0_20px_-8px_rgba(34,211,238,.7)]' },
  medium: { border: 'border-violet-400/40', chip: 'bg-violet-400/15 text-violet-300', glow: 'shadow-[0_0_20px_-8px_rgba(167,139,250,.7)]' },
  high:   { border: 'border-pink-500/50',   chip: 'bg-pink-500/15 text-pink-300',     glow: 'shadow-[0_0_24px_-6px_rgba(236,72,153,.8)]' },
};

export default function TaskItem({ task, arcade, focused, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const startEdit = () => { setDraft(task.text); setEditing(true); };
  function save() {
    const v = draft.trim();
    if (v && v !== task.text) onEdit(task.id, v);
    setEditing(false);
  }
  function onKey(e) {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') setEditing(false);
  }

  const label = editing ? (
    <input
      ref={inputRef}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={save}
      onKeyDown={onKey}
      aria-label="Edit task"
      maxLength={120}
      className={`w-full rounded bg-transparent text-base outline-none ${arcade ? 'ring-1 ring-fuchsia-400 px-1' : 'border-b border-stone-400'}`}
    />
  ) : (
    <span
      onDoubleClick={startEdit}
      title="Double-click to edit"
      className={`block break-words ${
        task.done ? (arcade ? 'text-violet-300/60 line-through' : 'text-stone-400 line-through') : arcade ? 'text-slate-100' : 'text-stone-800'
      }`}
    >
      {task.text}
    </span>
  );

  /* ---------- Zen row ---------- */
  if (!arcade) {
    return (
      <li id={`task-${task.id}`} className="group flex items-center gap-3 border-b border-stone-200/70 py-3 last:border-0">
        <button
          onClick={() => onToggle(task.id)}
          aria-label={task.done ? 'Mark as not done' : 'Mark as done'}
          className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
            task.done ? 'border-stone-700 bg-stone-700 text-white' : 'border-stone-300 hover:border-stone-500'
          }`}
        >
          {task.done && <Check size={12} strokeWidth={3} />}
        </button>
        <div className="min-w-0 flex-1">{label}</div>
        <button
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
          className="rounded p-1 text-stone-300 transition hover:text-stone-600 focus:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
        >
          <X size={16} />
        </button>
      </li>
    );
  }

  /* ---------- Arcade card ---------- */
  const s = STYLE[task.priority] ?? STYLE.medium;
  return (
    <li
      id={`task-${task.id}`}
      className={`animate-pop group flex items-center gap-3 rounded-2xl border bg-white/5 p-3 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 ${s.border} ${
        task.done ? 'opacity-55' : s.glow
      } ${focused ? 'scale-[1.02] ring-2 ring-yellow-300 ring-offset-2 ring-offset-[#0b0614]' : ''}`}
    >
      <button
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? 'Mark as not done' : 'Mark as done'}
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border-2 transition-all active:scale-90 ${
          task.done
            ? 'border-transparent bg-linear-to-br from-fuchsia-500 to-cyan-400 text-white'
            : 'border-violet-400/60 hover:border-fuchsia-400 hover:shadow-[0_0_12px_rgba(232,121,249,.6)]'
        }`}
      >
        {task.done && <Check size={16} strokeWidth={3} />}
      </button>

      <div className="min-w-0 flex-1">
        {label}
        <div className="mt-1 flex items-center gap-2">
          <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${s.chip}`}>{task.priority}</span>
          <span className="text-[10px] font-semibold text-yellow-300/80">
            {task.xpAwarded ? '✓ XP claimed' : `+${XP_BY_PRIORITY[task.priority]} XP`}
          </span>
        </div>
      </div>

      <button onClick={startEdit} aria-label="Edit task" className="rounded-lg p-1.5 text-violet-300/60 transition hover:bg-white/10 hover:text-cyan-300">
        <Pencil size={16} />
      </button>
      <button onClick={() => onDelete(task.id)} aria-label="Delete task" className="rounded-lg p-1.5 text-violet-300/60 transition hover:bg-white/10 hover:text-pink-400">
        <X size={18} />
      </button>
    </li>
  );
}
