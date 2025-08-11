const express = require('express');
const bodyParser = require('body-parser');
const { addTodoItem, clearTodoItems, readTodos, deleteTodoItem } = require('./functions');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get('/', (req, res) => {
    const fs = require('fs');
    fs.readFile('./home.html', 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('An error occurred');
        }
        res.send(data);
    });
});

app.post('/todos', (req, res) => {
    const { title } = req.body;
    const todos = readTodos();
    const newTodo = {
        id: generateUniqueId(),
        title,
        completed: false
    };
    todos.push(newTodo);
    saveTodos(todos);
    res.status(201).json(newTodo);
});

app.get('/todos', (req, res) => {
    res.json(readTodos());
});

app.put('/todos/:id', (req, res) => {
    const { id } = req.params;
    const todos = readTodos();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    if (todoIndex === -1) {
        return res.status(404).send('Todo not found');
    }
    todos[todoIndex].completed = true;
    saveTodos(todos);
    res.send('Todo marked as completed');
});

app.put('/todos/:id/incomplete', (req, res) => {
    const { id } = req.params;
    const todos = readTodos();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    if (todoIndex === -1) {
        return res.status(404).send('Todo not found');
    }
    todos[todoIndex].completed = false;
    saveTodos(todos);
    res.send('Todo marked as incomplete');
});

app.delete('/todos/:id', (req, res) => {
    const { id } = req.params;
    const deleted = deleteTodoItem(id);
    if (deleted) {
        res.status(200).send(`Todo with ID ${id} deleted`);
    } else {
        res.status(404).send('Todo not found');
    }
});

function generateUniqueId() {
    return Math.random().toString(36).substr(2, 9);
}

function saveTodos(todos) {
    const fs = require('fs');
    fs.writeFileSync('./storage.json', JSON.stringify(todos), 'utf8');
}

app.listen(3000, () => console.log('Server is running on http://localhost:3000'));
