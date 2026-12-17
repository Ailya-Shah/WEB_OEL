import TaskItem from './TaskItem';

export default function TaskList({ tasks, arcade, focusId, ...handlers }) {
  if (tasks.length === 0) {
    return (
      <p className={`py-12 text-center ${arcade ? 'text-violet-300/70' : 'text-sm text-stone-400'}`}>
        {arcade ? '🎮 No quests here. Add one to start earning XP!' : 'Nothing here. Enjoy the calm.'}
      </p>
    );
  }

  return (
    <ul className={arcade ? 'flex flex-col gap-3' : ''}>
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} arcade={arcade} focused={focusId === t.id} {...handlers} />
      ))}
    </ul>
  );
}
