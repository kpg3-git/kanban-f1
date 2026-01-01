import { NavLink } from "react-router-dom";

const navItem =
  "flex flex-col items-center gap-1 px-3 py-3 rounded-lg text-sm transition  dark:text-white";

export default function Sidebar() {
  return (
    <aside className="
    w-16 sm:w-20 md:w-24
    bg-white dark:bg-gray-800
    border-r dark:border-gray-700
    flex flex-col items-center
    py-4 gap-4
  ">

      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${navItem} ${
            isActive
              ? "bg-gray-200 dark:bg-gray-700 font-semibold"
              : "hover:bg-gray-100 dark:hover:bg-gray-700"
          }`
        }
      >
        <span className="text-xl">🏠</span>
        <span>Home</span>
      </NavLink>
{/* reports */}
      <NavLink
        to="/reports"
        className={({ isActive }) =>
          `${navItem} ${
            isActive
              ? "bg-gray-200 dark:bg-gray-700 font-semibold"
              : "hover:bg-gray-100 dark:hover:bg-gray-700"
          }`
        }
      >
        <span className="text-xl">📊</span>
        <span>Reports</span>
      </NavLink>
{/* favourites */}
      <NavLink
        to="/favourites"
        className={({ isActive }) =>
          `${navItem} ${
            isActive
              ? "bg-gray-200 dark:bg-gray-700 font-semibold"
              : "hover:bg-gray-100 dark:hover:bg-gray-700"
          }`
        }
      >
        <span className="text-xl">❤️</span>
        <span>Fav</span>
      </NavLink>
{/* pin */}
      <NavLink
        to="/pinned"
        className={({ isActive }) =>
          `${navItem} ${
            isActive
              ? "bg-gray-200 dark:bg-gray-700 font-semibold"
              : "hover:bg-gray-100 dark:hover:bg-gray-700"
          }`
        }
      >
        <span className="text-xl">📌</span>
        <span>Pinned</span>
      </NavLink>
{/* help */}
      <NavLink
        to="/help"
        className={({ isActive }) =>
          `${navItem} ${
            isActive
              ? "bg-gray-200 dark:bg-gray-700 font-semibold"
              : "hover:bg-gray-100 dark:hover:bg-gray-700"
          }`
        }
      >
        <span className="text-xl">❓</span>
        <span>Help</span>
      </NavLink>
    </aside>
  );
}
