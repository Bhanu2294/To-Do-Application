import { useEffect, useState } from "react";
import API from "../services/api";

function TodoDetails({ id }) {
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    const loadTodo = async () => {
      try {
        const response = await API.get(`/todos/${id}`);
        setTodo(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    loadTodo();
  }, [id]);

  if (!todo) {
    return (
      <div className="details-container">
        <h2>Loading...</h2>
      </div>
    );
  }

  const priorityColor = {
    High: "#ef4444",
    Medium: "#f59e0b",
    Low: "#22c55e",
  };

  const getDueTime = () => {
    if (!todo.dueDate) return "No Due Date";

    const now = new Date();
    const due = new Date(todo.dueDate);

    // End of selected due date
    due.setHours(23, 59, 59, 999);

    const diff = due - now;

    if (diff <= 0) {
      const overdue = Math.abs(diff);

      const days = Math.floor(overdue / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (overdue % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
      );

      return `Overdue by ${days} day(s) ${hours} hour(s)`;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
      (diff % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
    );

    return `${days} day(s) ${hours} hour(s) left`;
  };

  return (
    <div className="details-container">
      <div className="details-card">

        <div className="details-header">

          <h1>{todo.title}</h1>

          <span
            className="priority-badge"
            style={{
              background: priorityColor[todo.priority],
            }}
          >
            {todo.priority}
          </span>

        </div>

        <hr />

        <div className="details-section">

          <h3>Description</h3>

          <p>{todo.description}</p>

        </div>

        <div className="details-grid">

          <div className="info-box">

            <h4>Status</h4>

            <p>
              {todo.status === "Completed"
                ? "🟢 Completed"
                : "🟡 Active"}
            </p>

          </div>

          <div className="info-box">

            <h4>Due Date</h4>

            <p>
              {todo.dueDate
                ? new Date(todo.dueDate).toLocaleDateString()
                : "Not Set"}
            </p>

          </div>

          <div className="info-box">

            <h4>Time Remaining</h4>

            <p
              style={{
                color: getDueTime().includes("Overdue")
                  ? "#dc2626"
                  : "#16a34a",
                fontWeight: "bold",
              }}
            >
              {getDueTime()}
            </p>

          </div>

          <div className="info-box">

            <h4>Created</h4>

            <p>
              {new Date(todo.createdAt).toLocaleString()}
            </p>

          </div>

          <div className="info-box">

            <h4>Last Updated</h4>

            <p>
              {new Date(todo.updatedAt).toLocaleString()}
            </p>

          </div>

        </div>

        <button
          className="back-btn"
          onClick={() => (window.location.href = "/")}
        >
          ← Back to Dashboard
        </button>

      </div>
    </div>
  );
}

export default TodoDetails;