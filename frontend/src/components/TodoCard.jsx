function TodoCard({
  todo,
  onDelete,
  onToggleStatus,
}) {
  const priorityColor = {
    High: "#ef4444",
    Medium: "#f59e0b",
    Low: "#22c55e",
  };

  return (
    <div className="todo-card">
      <div className="todo-header">
        <h2>{todo.title}</h2>

        <span
          className="priority-badge"
          style={{
            background: priorityColor[todo.priority],
          }}
        >
          {todo.priority}
        </span>
      </div>

      <p className="description">
        {todo.description}
      </p>

      <div className="todo-info">
        <p>
          📅 <strong>Due:</strong>{" "}
          {todo.dueDate || "Not Set"}
        </p>

        <p>
          {todo.status === "Completed" ? "🟢" : "🟡"}{" "}
          <strong>Status:</strong> {todo.status}
        </p>
      </div>

      <div className="button-group">

        <button
          className="view-btn"
          onClick={() =>
            (window.location.href = `/details?id=${todo.id}`)
          }
        >
          View
        </button>

        <button
          className="edit-btn"
          onClick={() =>
            (window.location.href = `/add?id=${todo.id}`)
          }
        >
          Edit
        </button>

        <button
          className="complete-btn"
          onClick={() => onToggleStatus(todo)}
        >
          {todo.status === "Completed"
            ? "Mark Active"
            : "Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default TodoCard;