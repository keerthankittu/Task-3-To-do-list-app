const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Serve frontend
// Serve frontend (single file)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'front.html'));
});


let todos = [];
let nextId = 1;

app.get('/todos', (req, res) => res.json(todos));

app.post('/todos', (req, res) => {
    const { text, priority } = req.body;
    if (!text || !priority) return res.status(400).json({ error: 'Missing text or priority' });
    const newTodo = { id: nextId++, text, completed: false, priority };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.put('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    const { text, completed } = req.body;
    if (text !== undefined) todo.text = text;
    if (completed !== undefined) todo.completed = completed;
    res.json(todo);
});

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    todos = todos.filter(t => t.id !== id);
    res.status(204).send();
});

app.listen(PORT, () => console.log(`✅ Backend running at http://localhost:${PORT}`));
