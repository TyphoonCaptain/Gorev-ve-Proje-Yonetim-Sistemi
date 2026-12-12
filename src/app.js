const express = require('express');
const app = express();
const tasksRouter = require('./router/tasks');

// Use the tasks router for all routes starting with /api/tasks
app.use('/api/tasks', tasksRouter);

app.use(express.json());

// Define your routes here
app.get('/', (req, res) => {
    res.send('Welcome to the Stok Takibi Backend Proje!');
});

module.exports = app;