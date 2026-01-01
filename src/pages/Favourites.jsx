import { useTasks } from "../context/TaskContext";
import TaskCard from "../components/TaskCard";

export default function Favourites() {
  const { tasks } = useTasks();

  const favouriteTasks = tasks.filter(task => task.favourite);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4  dark:text-white">
        ❤️ Favourite Tasks
      </h2>

      {favouriteTasks.length === 0 ? (
        <div className="
          flex items-center justify-center
          h-64 text-gray-500
        ">
          No favourite tasks yet 🤍
        </div>
      ) : (
        <div className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-4
        ">
          {favouriteTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
