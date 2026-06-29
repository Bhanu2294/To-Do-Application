import { useEffect, useState } from "react";
import API from "../services/api";
import TodoCard from "../components/TodoCard";

function Home() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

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

  const fetchTodos = async () => {
    try {
      const response = await API.get("/todos");
      setTodos(response.data);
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

  // Toggle Active / Completed
  const toggleStatus = async (todo) => {
    try {
      await API.put(`/todos/${todo.id}`, {
        ...todo,
        status:
          todo.status === "Completed"
            ? "Active"
            : "Completed",
      });

      fetchTodos();
    } catch (error) {
      console.error(error);
    }
  };

  const priorityOrder = {
    High: 1,
    Medium: 2,
    Low: 3,
  };

  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "All") return true;
      return todo.status === filter;
    })
    .filter((todo) => {
      if (priorityFilter === "All") return true;
      return todo.priority === priorityFilter;
    })
    .filter(
      (todo) =>
        todo.title.toLowerCase().includes(search.toLowerCase()) ||
        todo.description.toLowerCase().includes(search.toLowerCase())
    )
    .sort(
      (a, b) =>
        priorityOrder[a.priority] - priorityOrder[b.priority]
    );

  return (
    <div className="container">

      <div className="home-header">
        <div>
          <h1>Todo Dashboard</h1>
          <p>Manage your daily tasks efficiently.</p>
        </div>

        <button
          className="add-btn"
          onClick={() => (window.location.href = "/add")}
        >
          + Add New Task
        </button>
      </div>

      <div className="toolbar">

        <input
          className="search-box"
          type="text"
          placeholder="🔍 Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter-box"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          className="filter-box"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

      </div>

      {filteredTodos.length === 0 ? (
        <h3>No Todos Found</h3>
      ) : (
        filteredTodos.map((todo) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            onDelete={deleteTodo}
            onToggleStatus={toggleStatus}
          />
        ))
      )}

    </div>
  );
}

export default Home;