// Loaded ONLY in Arcade mode (dynamic import), so Zen mode never downloads it.
import confetti from 'canvas-confetti';

const COLORS = ['#e879f9', '#ec4899', '#22d3ee', '#facc15', '#a78bfa'];

export function celebrate(priority = 'medium') {
  const particleCount = { low: 50, medium: 90, high: 150 }[priority] ?? 80;
  confetti({ particleCount, spread: 70, origin: { y: 0.75 }, colors: COLORS, disableForReducedMotion: true });
}

export function levelUp() {
  const end = Date.now() + 900;
  (function frame() {
    confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0 }, colors: COLORS, disableForReducedMotion: true });
    confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1 }, colors: COLORS, disableForReducedMotion: true });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}
