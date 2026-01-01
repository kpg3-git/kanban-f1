import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

export default function CreateTask() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { tasks, addTask, updateTask } = useTasks();

  const editingTask = id ? tasks.find((t) => t.id === id) : null;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedAt, setAssignedAt] = useState("");
  const [deadlineAt, setDeadlineAt] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("To Do");
  const [submitTo, setSubmitTo] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setAssignedAt(editingTask.assignedAt || "");
      setDeadlineAt(editingTask.deadlineAt || "");
      setPriority(editingTask.priority);
      setStatus(editingTask.status);
      setSubmitTo(editingTask.submitTo || "");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return alert("Title is required");

    const taskData = {
      id: editingTask?.id || crypto.randomUUID(),
      title,
      description,
      assignedAt,
      deadlineAt,
      priority,
      status,
      submitTo,
      favourite: editingTask?.favourite || false,
      pinned: editingTask?.pinned || false,
    };

    editingTask ? updateTask(taskData) : addTask(taskData);

    navigate("/");
  };

  return (
    <div className="max-w-xl mx-auto bg-white dark:bg-gray-600 p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">
        {editingTask ? "Edit Task" : "Create Task"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full border px-3 py-2 rounded"
          placeholder="Description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="datetime-local"
            value={assignedAt}
            onChange={(e) => setAssignedAt(e.target.value)}
            className="border px-2 py-1 rounded"
          />
          <input
            type="datetime-local"
            value={deadlineAt}
            onChange={(e) => setDeadlineAt(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option>Low</option>
            <option>High</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option>To Do</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
        </div>

        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Submit To (School / Office / Self)"
          value={submitTo}
          onChange={(e) => setSubmitTo(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="border px-4 py-2 rounded
            dark:hover:bg-white
            dark:hover:text-black
            dark:text-white
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-black text-white px-4 py-2 rounded  hover:bg-white hover:text-black
            dark:bg-white dark:text-black
            dark:hover:bg-gray-600 dark:text-black dark:hover:text-white"
          >
            {editingTask ? "Save Changes" : "Create Task"}
          </button>
        </div>
      </form>
    </div>
  );
}
