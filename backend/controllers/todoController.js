const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const filePath = path.join(__dirname, "../data/todos.json");

// Read todos from file
const readTodos = () => {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
};

// Write todos to file
const writeTodos = (todos) => {
    fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
};

// GET /todos
const getTodos = (req, res) => {
    const todos = readTodos();
    res.json(todos);
};

// GET /todos/:id
const getTodoById = (req, res) => {
    const todos = readTodos();
    const todo = todos.find((t) => t.id === req.params.id);

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    res.json(todo);
};

// POST /todos
const createTodo = (req, res) => {
    const todos = readTodos();

    const newTodo = {
        id: uuidv4(),
        title: req.body.title,
        description: req.body.description,
        priority: req.body.priority || "Medium",
        status: req.body.status || "Pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    todos.push(newTodo);
    writeTodos(todos);

    res.status(201).json(newTodo);
};

// PUT /todos/:id
const updateTodo = (req, res) => {
    const todos = readTodos();

    const index = todos.findIndex((t) => t.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Todo not found" });
    }

    todos[index] = {
        ...todos[index],
        ...req.body,
        updatedAt: new Date().toISOString(),
    };

    writeTodos(todos);

    res.json(todos[index]);
};

// DELETE /todos/:id
const deleteTodo = (req, res) => {
    const todos = readTodos();

    const filteredTodos = todos.filter((t) => t.id !== req.params.id);

    if (filteredTodos.length === todos.length) {
        return res.status(404).json({ message: "Todo not found" });
    }

    writeTodos(filteredTodos);

    res.json({ message: "Todo deleted successfully" });
};

module.exports = {
    getTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
};