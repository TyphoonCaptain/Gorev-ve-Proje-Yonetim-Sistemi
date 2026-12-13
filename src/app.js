const express = require('express');
const app = express();
const tasksRouter = require('./router/tasks');
const logger = require('./middleware/logger');


// Loglama middleware'ini uygulamaya ekle
app.use(logger);

app.use(express.json());

// api/tasks rotasını kullan
app.use('/api/tasks', tasksRouter);



// Anasayfa rotası
app.get('/', (req, res) => {
    res.send('Welcome to the Stok Takibi Backend Proje!');
});

module.exports = app;