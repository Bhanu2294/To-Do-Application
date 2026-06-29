const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
<input
value={title}
onChange={(e)=>setTitle(e.target.value)}
placeholder="Title"
/>

<input
value={description}
onChange={(e)=>setDescription(e.target.value)}
placeholder="Description"
/>

<button onClick={addTodo}>
Add Todo
</button>
const addTodo = async () => {

    await API.post("/todos", {

        title,
        description,
        priority: "Medium",
        status: "Pending"

    });

    setTitle("");
    setDescription("");

    fetchTodos();

};