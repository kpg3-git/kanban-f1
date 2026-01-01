import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDraggable } from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";

const truncate = (text, len = 60) =>
  text.length > len ? text.slice(0, len) + "..." : text;

const timerText = (assignedAt, deadlineAt) => {
  if (!assignedAt || !deadlineAt) return "";
  const diff = new Date(deadlineAt) - new Date(assignedAt);
  if (diff <= 0) return "Expired";
  const hrs = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(hrs / 24);
  return `${days}d ${hrs % 24}h left`;
};

export default function TaskCard({ task, isOverlay = false }) {
  const navigate = useNavigate();
  const { updateTask, deleteTask, toggleFavourite, togglePin } = useTasks();

  const draggable = useDraggable({ id: task.id });

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = isOverlay ? {} : draggable;

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: isOverlay ? 9999 : isDragging ? 50 : "auto",
      }
    : undefined;

  const [editTitle, setEditTitle] = useState(false);
  const [editDesc, setEditDesc] = useState(false);
  const [editStatus, setEditStatus] = useState(false);

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState(task.status);

  const [showDetails, setShowDetails] = useState(false);

  const saveInline = () => {
    updateTask({ ...task, title, description, status });
    setEditTitle(false);
    setEditDesc(false);
    setEditStatus(false);
  };

  return (
    <>
{/* task card */}
      <div
        ref={!isOverlay ? setNodeRef : null}
        style={style}
        className={`
          bg-white dark:bg-gray-700
          border border-gray-200 dark:border-gray-600
          rounded-lg p-3 mb-3 shadow-sm
          transition
          ${!isOverlay ? "hover:shadow-md" : ""}
        `}
      >

        <div className="flex items-start gap-2">
          {!isOverlay && (
            <button
              {...listeners}
              {...attributes}
              className="cursor-grab active:cursor-grabbing"
              title="Drag"
            >
              ☰
            </button>
          )}

          <div className="flex-1 min-w-0">
            {editTitle ? (
              <input
                className="w-full text-sm font-semibold px-2 py-1 border rounded"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={saveInline}
                autoFocus
              />
            ) : (
              <h3 className="font-semibold text-black truncate dark:text-white">{title} <button className="text-xs" onClick={() => setEditTitle(true)}>🖊</button></h3>
            )}
            
          </div>

          <div className="flex gap-2">
            <button className="px-2 py-1" onClick={() => togglePin(task.id)}>
              {task.pinned ? "📌" : "📍"}
            </button>
            <button onClick={() => toggleFavourite(task.id)}>
              {task.favourite ? "❤️" : "🤍"}
            </button>
          </div>
        </div>

        <p className="text-xs text-red-600 mt-1">
          {task.priority} Priority
        </p>

        <div className="mt-2">
          {editDesc ? (
            <textarea
              className="w-full text-sm px-2 py-1 border rounded"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onBlur={saveInline}
              autoFocus
            />
          ) : (
            <p className="text-sm text-gray-600 dark:text-white break-words">
              {truncate(description)}
              <button className="text-xs" onClick={() => setEditDesc(true)}>📝</button>
            </p>
          )}
        </div>

        {/* STATUS */}
        <div className="mt-2 text-xs dark:text-gray-300 font-bold">
          {editStatus ? (
            <select
              className="px-2 py-1 border rounded"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              onBlur={saveInline}
              autoFocus
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          ) : (
            <span>Status: {status} 
            <button className="text-xs" onClick={() => setEditStatus(true)}>🔁</button>
            </span>
          )}
        </div>

        <p className="text-xs text-red-500 mt-2">
          ⏱ {timerText(task.assignedAt, task.deadlineAt)}
        </p>

        <div className="flex justify-between mt-3">
          <button
            onClick={() => setShowDetails(true)}
            className="text-xs border px-2 py-1 rounded dark:text-white dark:hover:bg-gray-300 dark:hover:text-black hover:bg-gray-200"
          >
            DETAILS
          </button>

          <div className="flex gap-2">
            {/* <button onClick={() => setEditTitle(true)}>✏️</button> */}
            {/* <button onClick={() => setEditDesc(true)}>📝</button> */}
            {/* <button onClick={() => setEditStatus(true)}>🔁</button> */}
            <button className="text-black hover:underline dark:text-white dark:hover:underline" onClick={() => navigate(`/edit/${task.id}`)}>
              EDIT
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              className="text-red-600 hover:underline dark:hover:underline"
            >
              DELETE
            </button>
          </div>
        </div>
      </div>
{/* modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 p-4 rounded w-96">
            <h2 className="font-bold mb-2 text-black dark:text-white">Task Details</h2>
            <p className="text-black dark:text-white"><b className="dark:text-gray-400">Title: </b> {task.title}</p>
            <p className="text-black dark:text-white"><b className="dark:text-gray-400">Description: </b> {task.description}</p>
            <p className="text-black dark:text-white"><b className="dark:text-gray-400">Status: </b> { task.status}</p>
            <p className="text-black dark:text-white"><b className="dark:text-gray-400">Priority: </b> {task.priority}</p>

            <button
              onClick={() => setShowDetails(false)}
              className="mt-4 border px-3 py-1 rounded
              dark:text-white dark:hover:bg-gray-300 dark:hover:text-black hover:bg-gray-200"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
