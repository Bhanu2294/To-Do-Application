import { useEffect, useState } from "react";
import API from "../services/api";

function TodoDetails({ id }) {
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    API.get(`/todos/${id}`)
      .then((res) => setTodo(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!todo) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{todo.title}</h1>

      <p>Description: {todo.description}</p>

      <p>Status: {todo.status}</p>

      <p>Priority: {todo.priority}</p>

      <button onClick={() => (window.location.href = "/")}>
        Back
      </button>
    </div>
  );
}

export default TodoDetails;