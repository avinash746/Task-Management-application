import { useEffect, useState } from "react";
import api from "../api/axios";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch tasks from backend
  const fetchTasks = async (query = "") => {
    setLoading(true);
    try {
      const res = await api.get(`tasks/?search=${query}`);
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks", error);
    }
    setLoading(false);
  };

  // Initial load
  useEffect(() => {
    fetchTasks();
  }, []);

  // Delete task
  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await api.delete(`tasks/${id}/`);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  return (
    <div>
      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search task by title..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          fetchTasks(e.target.value);
        }}
        className="search-input"
      />

      {/* Loading */}
      {loading && <p>Loading tasks...</p>}

      {/* Task List */}
      {!loading && tasks.length === 0 && <p>No tasks found</p>}

      {!loading &&
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={deleteTask}
          />
        ))}
    </div>
  );
}
