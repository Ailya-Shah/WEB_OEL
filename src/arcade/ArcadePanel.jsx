import { motion } from 'framer-motion';
import { BADGES, XP_PER_LEVEL } from '../hooks/useGamification';

const R = 34;
const C = 2 * Math.PI * R;

function Stat({ label, value }) {
  return (
    <div className="rounded-xl bg-black/30 px-2 py-2 text-center ring-1 ring-white/10">
      <motion.div key={value} initial={{ scale: 1.4, color: '#f0abfc' }} animate={{ scale: 1, color: '#f1f5f9' }} className="text-lg font-black">
        {value}
      </motion.div>
      <div className="text-[10px] uppercase tracking-wider text-violet-300/70">{label}</div>
    </div>
  );
}

export default function ArcadePanel({ game, onReset }) {
  const { xp, level, xpIntoLevel, streak, todayCount, badges } = game;
  const pct = xpIntoLevel / XP_PER_LEVEL;

  return (
    <motion.section
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 rounded-2xl border border-violet-500/30 bg-white/5 p-4 shadow-[0_0_40px_-10px_rgba(168,85,247,.5)] backdrop-blur"
    >
      <div className="flex items-center gap-4">
        {/* Level ring */}
        <div className="relative h-20 w-20 shrink-0" aria-label={`Level ${level}, ${xpIntoLevel} of ${XP_PER_LEVEL} XP`}>
          <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
            <defs>
              <linearGradient id="xpGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e879f9" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <circle cx="40" cy="40" r={R} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="8" />
            <motion.circle
              cx="40" cy="40" r={R} fill="none" stroke="url(#xpGrad)" strokeWidth="8" strokeLinecap="round"
              strokeDasharray={C}
              initial={false}
              animate={{ strokeDashoffset: C * (1 - pct) }}
              transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-violet-300">Lvl</div>
              <motion.div key={level} initial={{ scale: 1.8, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} className="text-2xl font-black leading-none">
                {level}
              </motion.div>
            </div>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-2">
          <Stat label="XP" value={xp} />
          <Stat label="Streak" value={`${streak}🔥`} />
          <Stat label="Today" value={todayCount} />
        </div>
      </div>

      <p className="mt-3 text-xs text-violet-300/80">
        {XP_PER_LEVEL - xpIntoLevel} XP to level {level + 1}
      </p>

      {/* Badges */}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-violet-200">
          Badges {badges.length}/{BADGES.length}
        </span>
        <button
          onClick={() => window.confirm('Reset all XP, streaks and badges?') && onReset()}
          className="text-[11px] text-violet-300/50 underline-offset-2 transition hover:text-pink-300 hover:underline"
        >
          Reset progress
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {BADGES.map((b) => {
          const got = badges.includes(b.id);
          return (
            <motion.div
              key={b.id}
              whileHover={{ scale: 1.15, rotate: -6 }}
              whileTap={{ scale: 0.9 }}
              title={`${b.name}: ${b.desc}${got ? ' (unlocked)' : ' (locked)'}`}
              aria-label={`${b.name} badge, ${got ? 'unlocked' : 'locked'}`}
              className={`grid h-10 w-10 cursor-default place-items-center rounded-xl text-xl ring-1 ${
                got ? 'bg-linear-to-br from-fuchsia-500/30 to-cyan-400/30 ring-fuchsia-400/60' : 'bg-black/30 ring-white/10'
              }`}
            >
              <span className={got ? '' : 'opacity-25 grayscale'}>{b.icon}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
