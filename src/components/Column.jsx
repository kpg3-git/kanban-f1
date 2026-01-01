import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function Column({ id, title, color, tasks }) {
  const { setNodeRef, isOver } = useDroppable({
    id, 
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        flex flex-col rounded-lg
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
        transition
        ${isOver ? "ring-2 ring-blue-400" : ""}
      `}
      style={{
        minHeight: "70vh",
        overflow: "visible", 
      }}
    >

      <div
        className={`
          px-3 py-2 font-semibold text-center rounded-t-lg
          ${color === "red" ? "bg-red-100 text-red-700" : ""}
          ${color === "yellow" ? "bg-yellow-100 text-yellow-700" : ""}
          ${color === "green" ? "bg-green-100 text-green-700" : ""}
        `}
      >
        {title}
      </div>

      <div
        className="flex-1 p-3 space-y-3 overflow-y-auto"
        style={{ overflow: "visible" }} 
      >
        {tasks.length === 0 ? (
          <p className="text-sm text-gray-400 text-center mt-4">
            No tasks yet
          </p>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
}
