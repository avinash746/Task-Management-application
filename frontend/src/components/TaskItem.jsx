export default function TaskItem({ task, onDelete }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{task.title}</h3>
        <span className={`status ${task.status.replace(" ", "").toLowerCase()}`}>
          {task.status}
        </span>
      </div>

      <p className="description">{task.description}</p>

      <div className="meta">
        <p><strong>Due Date:</strong> {task.due_date}</p>
        <p><strong>Created By:</strong> {task.created_by}</p>
        <p><strong>Updated By:</strong> {task.updated_by}</p>
      </div>

      <div className="actions">
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
