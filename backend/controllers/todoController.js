const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const filePath = path.join(__dirname, "../data/todos.json");

// Read todos
const readTodos = () => {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
};

// Write todos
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
        return res.status(404).json({
            message: "Todo not found",
        });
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
        dueDate: req.body.dueDate || "",
        status: req.body.status || "Active",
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

    const index = todos.findIndex(
        (todo) => todo.id === req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Todo not found",
        });
    }

    todos[index] = {
        ...todos[index],
        title: req.body.title ?? todos[index].title,
        description: req.body.description ?? todos[index].description,
        priority: req.body.priority ?? todos[index].priority,
        dueDate: req.body.dueDate ?? todos[index].dueDate,
        status: req.body.status ?? todos[index].status,
        updatedAt: new Date().toISOString(),
    };

    writeTodos(todos);

    res.json(todos[index]);
};

// DELETE /todos/:id
const deleteTodo = (req, res) => {

    const todos = readTodos();

    const filteredTodos = todos.filter(
        (todo) => todo.id !== req.params.id
    );

    if (filteredTodos.length === todos.length) {
        return res.status(404).json({
            message: "Todo not found",
        });
    }

    writeTodos(filteredTodos);

    res.json({
        message: "Todo deleted successfully",
    });
};

module.exports = {
    getTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
};