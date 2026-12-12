const express = require('express');
const router = express.Router();
const filesystem = require('../utils/dosyaokuyaz');
const logger = require('../middleware/logger');
const validationMiddleware = require('../middleware/validation');

// Apply logger middleware to all routes in this router
router.use(logger);
// Apply validation middleware to all routes in this router
router.use(validationMiddleware);


// GET all tasks
router.get('/', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET a specific task by ID
router.get('/:id', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const taskId = Number(req.params.id);
        const task = tasks.find(task => task.id === taskId);
        if (task) {
            res.json(task);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }   

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET tasks by title or description
router.get('/search', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const { title, description } = req.query;
        const filteredTasks = tasks.filter(task => {
            const titleMatch = title ? task.title.toLowerCase().includes(title.toLowerCase()) : true;
            const descriptionMatch = description ? task.description.toLowerCase().includes(description.toLowerCase()) : true;
            return titleMatch && descriptionMatch;
        });
        res.json(filteredTasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET tasks by status or priority
router.get('/filter', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const { status, priority } = req.query;
        const filteredTasks = tasks.filter(task => {
            const statusMatch = status ? task.status.toLowerCase() === status.toLowerCase() : true;
            const priorityMatch = priority ? task.priority.toLowerCase() === priority.toLowerCase() : true;
            return statusMatch && priorityMatch;
        });
        res.json(filteredTasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET tasks sorted by title or priority
router.get('/sort', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const { sortBy, order } = req.query;
        const sortedTasks = tasks.sort((a, b) => {
            if (sortBy === 'title') {
                return order === 'desc' ? b.title.localeCompare(a.title) : a.title.localeCompare(b.title);
            } else if (sortBy === 'priority') {
                const priorityOrder = { 'high': 1, 'medium': 2, 'low': 3 };
                return order === 'desc' ? priorityOrder[b.priority] - priorityOrder[a.priority] : priorityOrder[a.priority] - priorityOrder[b.priority];
            }
            return 0;
        });
        res.json(sortedTasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST a new task
router.post('/', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const newTask = { id: Date.now(), ...req.body };
        tasks.push(newTask);
        await filesystem.dosyaYaz(tasks);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT (update) an existing task by ID
router.put('/:id', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const taskId = Number(req.params.id);
        const updatedTask = req.body;
        const taskIndex = tasks.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
            tasks[taskIndex] = { ...tasks[taskIndex], ...updatedTask, id: tasks[taskIndex].id }; // Preserve the original ID
            await filesystem.dosyaYaz(tasks);
            res.json(tasks[taskIndex]);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE a task by ID
router.delete('/:id', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const taskId = Number(req.params.id);
        const taskIndex = tasks.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
            const deletedTask = tasks.splice(taskIndex, 1);
            await filesystem.dosyaYaz(tasks);
            res.json(deletedTask[0]);
        }
        else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
