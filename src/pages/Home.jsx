import { useState } from "react";
import { DndContext, closestCenter, DragOverlay } from "@dnd-kit/core";
import Column from "../components/Column";
import TaskCard from "../components/TaskCard";
import { useTasks } from "../context/TaskContext";

export default function Home({ searchText, filterStatus }) {
  const { tasks, updateTask } = useTasks();
  const [activeTask, setActiveTask] = useState(null);

  const filteredTasks = tasks.filter((task) => {
    const title = task.title?.toLowerCase() || "";
    const desc = task.description?.toLowerCase() || "";

    const matchesSearch =
      title.includes(searchText.toLowerCase()) ||
      desc.includes(searchText.toLowerCase());

    const matchesFilter =
      filterStatus === "All" || task.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const sortTasks = (list) =>
    [...list].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      if (a.priority === "High" && b.priority !== "High") return -1;
      if (a.priority !== "High" && b.priority === "High") return 1;
      return 0;
    });

  const todo = sortTasks(filteredTasks.filter(t => t.status === "To Do"));
  const progress = sortTasks(filteredTasks.filter(t => t.status === "In Progress"));
  const done = sortTasks(filteredTasks.filter(t => t.status === "Done"));

  const handleDragStart = (e) => {
    setActiveTask(tasks.find(t => t.id === e.active.id));
  };

  const handleDragEnd = (e) => {
    setActiveTask(null);
    if (!e.over) return;

    const task = tasks.find(t => t.id === e.active.id);
    if (task && task.status !== e.over.id) {
      updateTask({ ...task, status: e.over.id });
    }
  };

  const hasResults = filteredTasks.length > 0;

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {hasResults ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Column id="To Do" title="To Do" color="red" tasks={todo} />
          <Column id="In Progress" title="In Progress" color="yellow" tasks={progress} />
          <Column id="Done" title="Done" color="green" tasks={done} />
        </div>
      ) : (
        <div className="flex items-center justify-center h-64 text-gray-500 dark:text-white">
          No relevant tasks found 🔍
        </div>
      )}

      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
