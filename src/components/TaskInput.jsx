import { useState } from 'react';
import { Plus } from 'lucide-react';
import { XP_BY_PRIORITY } from '../hooks/useGamification';

const PRIORITIES = [
  { id: 'low',    label: 'Low',  active: 'bg-cyan-400/25 text-cyan-200 ring-1 ring-cyan-300' },
  { id: 'medium', label: 'Med',  active: 'bg-violet-400/25 text-violet-200 ring-1 ring-violet-300' },
  { id: 'high',   label: 'High', active: 'bg-pink-500/25 text-pink-200 ring-1 ring-pink-400' },
];

export default function TaskInput({ arcade, onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');

  function submit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    onAdd(value, arcade ? priority : 'medium');
    setText('');
  }

  /* ---------- Zen: just a line and a plus ---------- */
  if (!arcade) {
    return (
      <form onSubmit={submit} className="mb-4 flex items-center gap-2 border-b border-stone-300 transition-colors focus-within:border-stone-700">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task"
          aria-label="New task"
          maxLength={120}
          className="flex-1 bg-transparent py-3 text-base text-stone-800 outline-none placeholder:text-stone-400"
        />
        <button type="submit" aria-label="Add task" disabled={!text.trim()} className="p-2 text-stone-400 transition hover:text-stone-800 disabled:opacity-30">
          <Plus size={20} />
        </button>
      </form>
    );
  }

  /* ---------- Arcade: input + priority chips + glowing button ---------- */
  return (
    <form onSubmit={submit} className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New quest…"
          aria-label="New task"
          maxLength={120}
          className="min-w-0 flex-1 rounded-xl bg-black/30 px-4 py-3 text-base outline-none ring-1 ring-white/10 placeholder:text-violet-300/50 focus:ring-2 focus:ring-fuchsia-400"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="rounded-xl bg-linear-to-r from-fuchsia-500 to-violet-600 px-5 font-bold text-white shadow-[0_0_20px_-4px_rgba(217,70,239,.8)] transition hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:shadow-none"
        >
          Add
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs" role="radiogroup" aria-label="Priority">
        <span className="text-violet-300/70">Priority</span>
        {PRIORITIES.map((p) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={priority === p.id}
            onClick={() => setPriority(p.id)}
            className={`rounded-lg px-2.5 py-1 font-semibold transition active:scale-95 ${
              priority === p.id ? p.active : 'bg-white/5 text-violet-200/70 hover:bg-white/10'
            }`}
          >
            {p.label} <span className="opacity-70">+{XP_BY_PRIORITY[p.id]}</span>
          </button>
        ))}
      </div>
    </form>
  );
}
