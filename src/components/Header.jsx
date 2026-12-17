import { Gamepad2, Leaf } from 'lucide-react';

export default function Header({ arcade, onToggle }) {
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <header className="mb-6 flex items-center justify-between gap-4">
      <div>
        {arcade ? (
          <h1 className="bg-linear-to-r from-fuchsia-400 via-pink-400 to-cyan-300 bg-clip-text text-3xl font-black tracking-tight text-transparent">
            Task Arcade
          </h1>
        ) : (
          <h1 className="text-2xl font-semibold tracking-tight text-stone-800">Tasks</h1>
        )}
        <p className="text-sm text-stone-400 dark:text-violet-300/70">
          {arcade ? 'Complete quests. Earn XP. Level up.' : today}
        </p>
      </div>

      <button
        onClick={onToggle}
        aria-pressed={arcade}
        aria-label={arcade ? 'Switch to Zen mode' : 'Switch to Arcade mode'}
        className={
          arcade
            ? 'flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-300/20 active:scale-95'
            : 'flex items-center gap-2 rounded-full border border-stone-300 px-3 py-1.5 text-sm text-stone-600 transition hover:border-violet-400 hover:text-violet-600 active:scale-95'
        }
      >
        {arcade ? <Leaf size={16} /> : <Gamepad2 size={16} />}
        {arcade ? 'Zen' : 'Arcade'}
      </button>
    </header>
  );
}
