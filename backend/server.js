const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

/* Get All Tasks */
app.get('/tasks', (req, res) => {
    db.query('SELECT * FROM tasks', (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

/* Add Task */
app.post('/tasks', (req, res) => {
    const { title, status } = req.body;

    db.query(
        'INSERT INTO tasks (title, status) VALUES (?, ?)',
        [title, status],
        (err, result) => {
            if (err) {
                res.status(500).send(err);
            } else {
                res.json({
                    message: 'Task Added',
                    id: result.insertId
                });
            }
        }
    );
});

/* Update Task */
app.put('/tasks/:id', (req, res) => {
    const { title, status } = req.body;
    const id = req.params.id;

    db.query(
        'UPDATE tasks SET title=?, status=? WHERE id=?',
        [title, status, id],
        (err) => {
            if (err) {
                res.status(500).send(err);
            } else {
                res.json({ message: 'Task Updated' });
            }
        }
    );
});

/* Delete Task */
app.delete('/tasks/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        'DELETE FROM tasks WHERE id=?',
        [id],
        (err) => {
            if (err) {
                res.status(500).send(err);
            } else {
                res.json({ message: 'Task Deleted' });
            }
        }
    );
});

app.listen(5000, () => {
    console.log('Server running on port 5000');
});