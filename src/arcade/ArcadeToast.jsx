import { motion, AnimatePresence } from 'framer-motion';

export default function ArcadeToast({ toasts }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="flex items-center gap-3 rounded-2xl border border-fuchsia-400/40 bg-[#1a0f2e]/90 px-4 py-2.5 shadow-[0_0_30px_-5px_rgba(236,72,153,.6)] backdrop-blur"
          >
            <span className="text-2xl">{t.icon}</span>
            <div>
              <p className="text-sm font-bold text-white">{t.title}</p>
              {t.sub && <p className="text-xs text-violet-300">{t.sub}</p>}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
