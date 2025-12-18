import { Link } from "react-router-dom";
import TaskList from "../components/TaskList";

export default function Home() {
  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1>Task Management System</h1>
        <p>Manage your tasks efficiently</p>
        <Link to="/create" className="btn">
          + Create Task
        </Link>
      </div>

      {/* Task List */}
      <TaskList />
    </div>
  );
}
