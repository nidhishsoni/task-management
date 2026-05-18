const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'task_management'
});

connection.connect((err) => {
    if (err) {
        console.log('Database Connection Failed');
    } else {
        console.log('Connected to MySQL');
    }
});

module.exports = connection;