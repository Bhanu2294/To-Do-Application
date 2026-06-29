import TodoForm from "../components/TodoForm";
import API from "../services/api";

function AddTodo() {

  const addTodo = async (todo) => {
    try {
      await API.post("/todos", todo);
      window.location.href = "/";
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">

      <button
        onClick={() => (window.location.href = "/")}
      >
        ← Back
      </button>

      <h1>Add a Task</h1>

      <TodoForm onAddTodo={addTodo} />

    </div>
  );
}

export default AddTodo;