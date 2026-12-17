import { useState, useMemo, useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react';
import { flushSync } from 'react-dom';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import ZenProgress from './components/ZenProgress';
import useLocalStorage from './hooks/useLocalStorage';
import useGamification from './hooks/useGamification';

// Arcade-only code is split into separate files that load on demand.
// Zen mode never downloads framer-motion or confetti -> fast first load.
const ArcadePanel = lazy(() => import('./arcade/ArcadePanel'));
const ArcadeControls = lazy(() => import('./arcade/ArcadeControls'));
const ArcadeToast = lazy(() => import('./arcade/ArcadeToast'));

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };
const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export default function App() {
  const [mode, setMode] = useLocalStorage('tm-mode', 'zen');
  const [tasks, setTasks] = useLocalStorage('tm-tasks', []);
  const [seenXp, setSeenXp] = useLocalStorage('tm-seen-xp', 0);
  const game = useGamification();

  const [filter, setFilter] = useState('all');
  const [sortByPriority, setSortByPriority] = useState(false);
  const [focusId, setFocusId] = useState(null);
  const [toasts, setToasts] = useState([]);
  const focusTimer = useRef(null);

  const arcade = mode === 'arcade';

  // Theme class on <html> (runs before paint so the view transition captures it)
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', arcade);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', arcade ? '#0b0614' : '#fafaf9');
  }, [arcade]);

  // Surprise: XP earned silently in Zen mode is revealed when entering Arcade
  useEffect(() => {
    if (!arcade) return;
    if (game.xp > seenXp) {
      pushToast({ icon: '🌙', title: `+${game.xp - seenXp} XP earned in Zen mode`, sub: 'Your quiet work counted!' });
    }
    setSeenXp(game.xp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arcade]);

  function pushToast(t) {
    const id = makeId();
    setToasts((prev) => [...prev, { ...t, id }]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 2800);
  }

  /* ---------- Mode switch with circular reveal ---------- */
  function switchMode(e) {
    const next = arcade ? 'zen' : 'arcade';
    const r = e.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty('--x', `${r.left + r.width / 2}px`);
    root.style.setProperty('--y', `${r.top + r.height / 2}px`);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !reduce) {
      document.startViewTransition(() => flushSync(() => setMode(next)));
    } else {
      setMode(next);
    }
  }

  /* ---------- Task CRUD ---------- */
  function addTask(text, priority) {
    setTasks((prev) => [{ id: makeId(), text, priority, done: false, xpAwarded: false, createdAt: Date.now() }, ...prev]);
  }

  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const nowDone = !task.done;
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: nowDone, xpAwarded: t.xpAwarded || nowDone } : t)));

    // XP is given once per task (unchecking/rechecking can't farm points)
    if (nowDone && !task.xpAwarded) {
      const result = game.reward(task);
      if (arcade) {
        setSeenXp(result.totalXp);
        import('./arcade/celebrate').then((m) => (result.leveledUp ? m.levelUp() : m.celebrate(task.priority)));
        pushToast({ icon: '⚡', title: `+${result.xpGained} XP`, sub: task.text });
        if (result.leveledUp) pushToast({ icon: '🚀', title: `Level up! You're level ${result.level}` });
        result.newBadges.forEach((b) => pushToast({ icon: b.icon, title: `Badge unlocked: ${b.name}`, sub: b.desc }));
      }
    }
  }

  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));
  const editTask = (id, text) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  const clearDone = () => setTasks((prev) => prev.filter((t) => !t.done));

  function focusRandom() {
    const active = tasks.filter((t) => !t.done);
    if (!active.length) return pushToast({ icon: '🎉', title: 'All quests complete!' });
    const pick = active[Math.floor(Math.random() * active.length)];
    setFilter('all');
    setFocusId(pick.id);
    setTimeout(() => document.getElementById(`task-${pick.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
    clearTimeout(focusTimer.current);
    focusTimer.current = setTimeout(() => setFocusId(null), 4000);
  }

  /* ---------- What to show ---------- */
  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => !t.done).length,
    done: tasks.filter((t) => t.done).length,
  };

  const visible = useMemo(() => {
    let list = tasks;
    if (arcade && filter === 'active') list = list.filter((t) => !t.done);
    if (arcade && filter === 'done') list = list.filter((t) => t.done);
    list = [...list].sort((a, b) => Number(a.done) - Number(b.done)); // finished tasks sink
    if (arcade && sortByPriority) list.sort((a, b) => Number(a.done) - Number(b.done) || PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]);
    return list;
  }, [tasks, arcade, filter, sortByPriority]);

  return (
    <div className="relative min-h-dvh overflow-x-hidden text-stone-800 dark:text-slate-100">
      {arcade && (
        <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="blob absolute -left-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-600/30 blur-3xl" />
          <div className="blob blob-delay absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="blob absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-violet-600/25 blur-3xl" />
        </div>
      )}

      <main className="relative mx-auto max-w-xl px-4 py-8 sm:py-14">
        <Header arcade={arcade} onToggle={switchMode} />

        {arcade ? (
          <Suspense fallback={<div className="mb-6 h-52 rounded-2xl bg-white/5" />}>
            <ArcadePanel game={game} onReset={game.reset} />
          </Suspense>
        ) : (
          <ZenProgress done={counts.done} total={counts.all} />
        )}

        <TaskInput arcade={arcade} onAdd={addTask} />

        {arcade && tasks.length > 0 && (
          <Suspense fallback={null}>
            <ArcadeControls
              filter={filter}
              setFilter={setFilter}
              counts={counts}
              sortByPriority={sortByPriority}
              setSortByPriority={setSortByPriority}
              onFocus={focusRandom}
              onClearDone={clearDone}
            />
          </Suspense>
        )}

        <TaskList tasks={visible} arcade={arcade} focusId={focusId} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />

        <p className="mt-10 text-center text-xs text-stone-300 dark:text-violet-300/40">Double-click a task to edit</p>
      </main>

      {arcade && (
        <Suspense fallback={null}>
          <ArcadeToast toasts={toasts} />
        </Suspense>
      )}
    </div>
  );
}
