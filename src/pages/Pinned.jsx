import { useTasks } from "../context/TaskContext";
import TaskCard from "../components/TaskCard";

export default function Pinned() {
  const { tasks } = useTasks();

  const pinnedTasks = tasks.filter(task => task.pinned);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4  dark:text-white">
        📌 Pinned Tasks
      </h2>

      {pinnedTasks.length === 0 ? (
        <div className="flex items-center justify-center h-64 text-gray-500">
          No pinned tasks yet 📍
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pinnedTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
