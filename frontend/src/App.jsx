import TodoList from "./pages/TodoList";
import TodoDetails from "./pages/TodoDetails";

function App() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  return id ? <TodoDetails id={id} /> : <TodoList />;
}

export default App;