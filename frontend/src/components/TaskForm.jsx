import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function TaskForm() {
  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
    due_date: "",
    status: "Pending",
    remarks: "",
    created_by: "Admin",
    updated_by: "Admin",
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("tasks/", task);
      alert("Task created successfully");
      navigate("/");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Something went wrong");
    }
  };

  return (
    <div className="container">
      <h2>Create Task</h2>

      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={task.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Task Description"
          value={task.description}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="due_date"
          value={task.due_date}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          value={task.status}
          onChange={handleChange}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <textarea
          name="remarks"
          placeholder="Remarks"
          value={task.remarks}
          onChange={handleChange}
        />

        <button type="submit" className="btn">
          Create Task
        </button>
      </form>
    </div>
  );
}
