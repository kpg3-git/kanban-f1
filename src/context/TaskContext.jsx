import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  /* 💾 Persist */
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  /* ➕ Create */
  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  /* ✏️ Update */
  const updateTask = (updated) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t))
    );
  };

  /* ❌ Delete */
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  /* ❤️ Favourite */
  const toggleFavourite = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, favourite: !t.favourite } : t
      )
    );
  };

  /* 📌 Pin */
  const togglePin = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, pinned: !t.pinned } : t
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleFavourite,
        togglePin,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}
