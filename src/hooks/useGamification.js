import useLocalStorage from './useLocalStorage';

export const XP_BY_PRIORITY = { low: 10, medium: 20, high: 30 };
export const XP_PER_LEVEL = 100;

export const levelFromXp = (xp) => Math.floor(xp / XP_PER_LEVEL) + 1;

export const BADGES = [
  { id: 'first',   icon: '🌱', name: 'First Step',  desc: 'Complete your first task',      test: (s) => s.totalCompleted >= 1 },
  { id: 'brave',   icon: '🛡️', name: 'Brave',       desc: 'Complete a high-priority task',  test: (s) => s.highCompleted >= 1 },
  { id: 'fire',    icon: '🔥', name: 'On Fire',     desc: 'Complete 5 tasks in one day',   test: (s) => s.today.count >= 5 },
  { id: 'streak3', icon: '📅', name: 'Consistent',  desc: 'Keep a 3-day streak',           test: (s) => s.streak >= 3 },
  { id: 'level5',  icon: '⭐', name: 'Rising Star', desc: 'Reach level 5',                 test: (s) => levelFromXp(s.xp) >= 5 },
  { id: 'master',  icon: '🏆', name: 'Task Master', desc: 'Complete 25 tasks',             test: (s) => s.totalCompleted >= 25 },
];

const INITIAL = {
  xp: 0,
  streak: 0,
  lastActive: null,
  today: { date: null, count: 0 },
  totalCompleted: 0,
  highCompleted: 0,
  badges: [],
};

const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const yesterdayKey = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dayKey(d);
};

// All XP / level / streak / badge logic lives here.
// It runs in BOTH modes - Zen users earn XP silently, Arcade users see it.
export default function useGamification() {
  const [raw, setRaw] = useLocalStorage('tm-game', INITIAL);
  const state = { ...INITIAL, ...raw };

  const today = dayKey();
  const streakAlive = state.lastActive === today || state.lastActive === yesterdayKey();
  const todayCount = state.today.date === today ? state.today.count : 0;

  function reward(task) {
    const xpGained = XP_BY_PRIORITY[task.priority] ?? 20;
    const streak =
      state.lastActive === today ? state.streak :
      state.lastActive === yesterdayKey() ? state.streak + 1 : 1;

    const next = {
      ...state,
      xp: state.xp + xpGained,
      streak,
      lastActive: today,
      today: { date: today, count: todayCount + 1 },
      totalCompleted: state.totalCompleted + 1,
      highCompleted: state.highCompleted + (task.priority === 'high' ? 1 : 0),
    };
    const newBadges = BADGES.filter((b) => !state.badges.includes(b.id) && b.test(next));
    next.badges = [...state.badges, ...newBadges.map((b) => b.id)];
    setRaw(next);

    return {
      xpGained,
      newBadges,
      leveledUp: levelFromXp(next.xp) > levelFromXp(state.xp),
      level: levelFromXp(next.xp),
      totalXp: next.xp,
    };
  }

  const reset = () => setRaw(INITIAL);

  return {
    xp: state.xp,
    level: levelFromXp(state.xp),
    xpIntoLevel: state.xp % XP_PER_LEVEL,
    streak: streakAlive ? state.streak : 0,
    todayCount,
    badges: state.badges,
    reward,
    reset,
  };
}
