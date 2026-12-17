# Task Moods: One App, Two Moods

A task list app that reconciles two conflicting sets of requirements:

- **Zen mode**: minimalist, light, little text, few controls, fast loading
- **Arcade mode**: dark neon theme, animations, many controls, gamification (XP, levels, streaks, badges, confetti)

Both modes share the same tasks and the same XP system. XP earned in Zen mode is revealed when you switch to Arcade.

## Tech stack
React 18 · Vite 6 · Tailwind CSS 4 · Framer Motion · canvas-confetti · Lucide icons · localStorage · View Transitions API

## Run it
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Production build (for the performance check)
```bash
npm run build
npm run preview
```
Open http://localhost:4173 and run Lighthouse in Chrome DevTools.

## Folder structure
```
src/
  App.jsx                  main logic: tasks, mode switch, lazy loading
  index.css                Tailwind, themes, animations, reduced-motion
  hooks/
    useLocalStorage.js     saves data in the browser
    useGamification.js     XP, levels, streaks, badges
  components/              shared by both modes (always loaded)
    Header.jsx  TaskInput.jsx  TaskList.jsx  TaskItem.jsx  ZenProgress.jsx
  arcade/                  loaded only when Arcade mode is on
    ArcadePanel.jsx  ArcadeControls.jsx  ArcadeToast.jsx  celebrate.js
```
