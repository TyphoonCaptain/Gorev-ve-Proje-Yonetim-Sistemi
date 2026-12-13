const express = require('express');
const router = express.Router();

const filesystem = require('../utils/dosyaokuyaz');
const validationMiddleware = require('../middleware/validation');


// GET ile tüm görevleri getir
router.get('/', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ile arama yapma (title veya description üzerinden)
router.get('/search', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const { title, description } = req.query;
        const filteredTasks = tasks.filter(task => {
            const titleMatch = title
                ? task.title.toLowerCase().includes(title.toLowerCase())
                : true;

            const descriptionMatch = description
                ? task.description.toLowerCase().includes(description.toLowerCase())
                : true;

            return titleMatch && descriptionMatch;
        });

        res.json(filteredTasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ile belirli bir status veya priority sahip görevleri filtrele
router.get('/filter', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const { status, priority } = req.query;

        const filteredTasks = tasks.filter(task => {
            const statusMatch = status
                ? task.status.toLowerCase() === status.toLowerCase()
                : true;

            const priorityMatch = priority
                ? task.priority.toLowerCase() === priority.toLowerCase()
                : true;

            return statusMatch && priorityMatch;
        });

        res.json(filteredTasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ile belirli bir alan (title veya priority) üzerinden sıralama yap
router.get('/sort', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const { sortBy, order } = req.query;

        const sortedTasks = [...tasks].sort((a, b) => {
            if (sortBy === 'title') {
                return order === 'desc'
                    ? b.title.localeCompare(a.title)
                    : a.title.localeCompare(b.title);
            }

            if (sortBy === 'priority') {
                const priorityOrder = {
                    high: 1,
                    medium: 2,
                    low: 3
                };

                return order === 'desc'
                    ? priorityOrder[b.priority] - priorityOrder[a.priority]
                    : priorityOrder[a.priority] - priorityOrder[b.priority];
            }

            return 0;
        });

        res.json(sortedTasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ile belirli bir ID'ye sahip görevi al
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

// POST ile yeni bir görev ekle
router.post('/', validationMiddleware, async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const newTask = {
            id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
            ...req.body
        };

        tasks.push(newTask);

        await filesystem.dosyaYaz(tasks);

        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT ile verilen ID'ye sahip bir görevi güncelle
router.put('/:id', validationMiddleware, async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const taskId = Number(req.params.id);
        const updatedTask = req.body;

        const taskIndex = tasks.findIndex(task => task.id === taskId);

        if (taskIndex !== -1) {
            tasks[taskIndex] = {
                ...tasks[taskIndex],
                ...updatedTask,
                id: tasks[taskIndex].id
            };

            await filesystem.dosyaYaz(tasks);

            res.json(tasks[taskIndex]);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE ile belirli bir ID'ye sahip görevi sil
router.delete('/:id', async (req, res) => {
    try {
        const tasks = await filesystem.dosyaOku();
        const taskId = Number(req.params.id);
        const taskIndex = tasks.findIndex(task => task.id === taskId);

        if (taskIndex !== -1) {
            const deletedTask = tasks.splice(taskIndex, 1);

            await filesystem.dosyaYaz(tasks);

            res.json(deletedTask[0]);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
    
