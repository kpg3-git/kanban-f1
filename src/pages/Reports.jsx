import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
import { useTasks } from "../context/TaskContext";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

export default function Reports() {
  const { tasks } = useTasks();

  const statusCounts = {
    "To Do": 0,
    "In Progress": 0,
    "Done": 0,
  };

  const priorityCounts = {
    High: 0,
    Low: 0,
  };

  tasks.forEach((task) => {
    if (statusCounts[task.status] !== undefined) {
      statusCounts[task.status]++;
    }
    if (priorityCounts[task.priority] !== undefined) {
      priorityCounts[task.priority]++;
    }
  });

  // PIE CHART — STATUS
  const statusData = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        data: Object.values(statusCounts),
        backgroundColor: ["#f87171", "#facc15", "#4ade80"],
      },
    ],
  };

  // BAR CHART — PRIORITY
  const priorityData = {
    labels: Object.keys(priorityCounts),
    datasets: [
      {
        label: "Tasks",
        data: Object.values(priorityCounts),
        backgroundColor: ["#ef4444", "#60a5fa"],
      },
    ],
  };

  return (
    <div className="p-4 dark:text-white">
      <h2 className="text-xl font-bold mb-6">
        📊 Task Reports
      </h2>

      {tasks.length === 0 ? (
        <div className="text-gray-500 text-center mt-20  dark:text-white">
          No data available to generate reports 📉
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8  dark:text-white">
          
          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow overflow-x-auto  dark:text-white">
            <h3 className="font-semibold mb-4 text-center">
              Tasks by Status
            </h3>
            <Pie data={statusData} />
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <h3 className="font-semibold mb-4 text-center">
              Tasks by Priority
            </h3>
            <Bar className=" dark:text-white" data={priorityData} />
          </div>

        </div>
      )}
    </div>
  );
}
