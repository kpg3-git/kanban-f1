import { useNavigate } from "react-router-dom";

export default function Navbar({
  searchText,
  setSearchText,
  filterStatus,
  setFilterStatus,
  darkMode,
  setDarkMode,
}) {
  const navigate = useNavigate();

  return (
    <header className="
      flex flex-col gap-3 sm:flex-row 
      sm:items-center sm:justify-between
      px-4 py-3
      bg-white dark:bg-gray-800
      border-b dark:border-gray-700
    ">

      <h1
        className="font-bold text-lg cursor-pointer  dark:text-white" 
        onClick={() => navigate("/")}
      >
        KANBAN STYLE TASK MANAGEMENT APP
      </h1>

      <div className="flex flex-col gap-2 w-full sm:flex-row sm:w-auto sm:items-center">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="
            px-3 py-1 border rounded w-full sm:w-48
            dark:bg-gray-700 dark:text-white
          "
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="
            px-2 py-1 border rounded
            dark:bg-gray-700 dark:text-white
          "
        >
          <option value="All">All</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="
            px-3 py-1 rounded border
            dark:border-gray-600
            hover:bg-gray-100 dark:hover:bg-gray-700
          "
          title="Toggle Dark Mode"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        <button
          onClick={() => navigate("/create")}
          className="
            bg-black text-white px-4 py-1 rounded
            hover:bg-white hover:text-black
            dark:bg-white dark:text-black
            dark:hover:bg-black dark:text-black dark:hover:text-white
          "
        >
          + Create
        </button>
      </div>
    </header>
  );
}
