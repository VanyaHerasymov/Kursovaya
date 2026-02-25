const express = require('express');
const pool = require('./db');
const cors = require('cors'); // <--- Мы подключили библиотеку, которую ты только что установил

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Сервер запущен и работает!');
});

app.get('/tasks', async (req, res) => {
    try {
        const allTasks = await pool.query('SELECT * FROM tasks');
        res.json(allTasks.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Ошибка сервера');
    }
});

app.listen(PORT, () => {
    console.log(`Сервер стартовал на http://localhost:${PORT}`);
});