import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import TodoDetails from "./pages/TodoDetails";

function App() {
  const path = window.location.pathname;
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (path === "/add") {
    return <AddTodo />;
  }

  if (path === "/details") {
    return <TodoDetails id={id} />;
  }

  return <Home />;
}

export default App;