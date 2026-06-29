import { useEffect, useState } from "react";
import API from "../services/api";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Load todos
  useEffect(() => {
    const loadTodos = async () => {
      try {
        const response = await API.get("/todos");
        setTodos(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    loadTodos();
  }, []);

  // Fetch todos after add/delete/update
  const fetchTodos = async () => {
    try {
      const response = await API.get("/todos");
      setTodos(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Add Todo
  const addTodo = async () => {
    if (!title.trim() || !description.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/todos", {
        title,
        description,
        priority: "Medium",
        status: "Pending",
      });

      setTitle("");
      setDescription("");

      fetchTodos();
    } catch (error) {
      console.error(error);
    }
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}`);
      fetchTodos();
    } catch (error) {
      console.error(error);
    }
  };

  // Mark Complete
  const completeTodo = async (todo) => {
    try {
      await API.put(`/todos/${todo.id}`, {
        ...todo,
        status: "Completed",
      });

      fetchTodos();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <button onClick={addTodo}>Add Todo</button>

      <hr />

      {todos.length === 0 ? (
        <p>No Todos Available</p>
      ) : (
        todos.map((todo) => (
          <div
            key={todo.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{todo.title}</h3>

            <p>{todo.description}</p>

            <p>Status: {todo.status}</p>

            <button
              onClick={() =>
                (window.location.href = `/?id=${todo.id}`)
              }
            >
              View Details
            </button>

            <button
              onClick={() => completeTodo(todo)}
              style={{ marginLeft: "10px" }}
            >
              Complete
            </button>

            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TodoList;