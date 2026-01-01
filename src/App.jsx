import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import CreateTask from "./pages/CreateTask";
import Reports from "./pages/Reports";
import Favourites from "./pages/Favourites";
import Pinned from "./pages/Pinned";
import Help from "./pages/Help";

export default function App() {
// darkmode
  const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("theme") === "dark";
});

useEffect(() => {
  const root = document.documentElement;
  if (darkMode) {
    root.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    root.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
}, [darkMode]);

  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  return (
    <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      <Navbar 
        searchText={searchText}
        setSearchText={setSearchText}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          darkMode={darkMode}
          setDarkMode={setDarkMode}  
        />
        <main className="flex-1 p-4 overflow-y-auto">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  searchText={searchText}
                  filterStatus={filterStatus}
                />
              }
            />
            <Route path="/create" element={<CreateTask />} />
            <Route path="/edit/:id" element={<CreateTask />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/pinned" element={<Pinned />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
