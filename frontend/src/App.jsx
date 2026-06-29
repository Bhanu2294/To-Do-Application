import TodoList from "./pages/TodoList";
import TodoDetails from "./pages/TodoDetails";

function App() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (id) {
    return <TodoDetails id={id} />;
  }

  return <TodoList />;
}

export default App;