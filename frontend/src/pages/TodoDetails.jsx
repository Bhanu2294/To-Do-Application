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
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo Details</h1>

      <h2>{todo.title}</h2>

      <p><strong>Description:</strong> {todo.description}</p>

      <p><strong>Priority:</strong> {todo.priority}</p>

      <p><strong>Status:</strong> {todo.status}</p>

      <p><strong>Due Date:</strong> {todo.dueDate}</p>

      <p><strong>Created:</strong> {todo.createdAt}</p>

      <p><strong>Updated:</strong> {todo.updatedAt}</p>

      <button
        onClick={() => (window.location.href = "/")}
      >
        Back
      </button>
    </div>
  );
}

export default TodoDetails;