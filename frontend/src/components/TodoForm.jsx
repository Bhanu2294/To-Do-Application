import { useEffect, useState } from "react";
import API from "../services/api";

function TodoForm({ onAddTodo }) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (!id) return;

    const loadTodo = async () => {
      try {
        const res = await API.get(`/todos/${id}`);

        setTitle(res.data.title);
        setDescription(res.data.description);
        setPriority(res.data.priority);
        setDueDate(res.data.dueDate || "");
      } catch (err) {
        console.error(err);
      }
    };

    loadTodo();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill all required fields");
      return;
    }

    const todo = {
      title,
      description,
      priority,
      dueDate,
      status: "Active",
    };

    try {
      if (id) {
        await API.put(`/todos/${id}`, todo);
      } else {
        await onAddTodo(todo);
      }

      window.location.href = "/";
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="todo-form-card">
      <h2>{id ? "Update the Task  " : "Add New Task"}</h2>

      <form onSubmit={handleSubmit}>

        <label>Title</label>
        <input
          type="text"
          placeholder="Enter todo title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Description</label>
        <textarea
          placeholder="Describe your task..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="row">

          <div className="field">
            <label>Priority</label>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <div className="field">
            <label>Due Date</label>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

        </div>

        <button className="add-btn">
          {id ? "Update Todo" : "+ Add Todo"}
        </button>

      </form>
    </div>
  );
}

export default TodoForm;