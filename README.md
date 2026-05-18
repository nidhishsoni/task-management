# Task Management Application

A full-stack Task Management Web Application developed using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

This application allows users to create, update, delete, and track tasks with a responsive user interface.

---

# Features

- Add new tasks
- View all tasks
- Update task status
- Delete tasks
- Responsive design for desktop and mobile
- REST API integration
- MySQL database connectivity

---

# Technologies Used

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- Node.js
- Express.js

## Database
- MySQL

---

# Project Structure

```plaintext
task-management-app/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│
├── database/
│   └── task_management.sql
│
└── README.md
```

---

# Software Required

Install the following software before running the project:

- Node.js
- MySQL
- VS Code

---

# Database Setup

## Step 1: Create Database

Open MySQL Workbench or MySQL Command Line and run:

```sql
CREATE DATABASE task_management;

USE task_management;

CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    status VARCHAR(50)
);
```

---

# Backend Setup

## Step 1: Open Terminal

Navigate to backend folder:

```bash
cd backend
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Configure MySQL

Open:

```plaintext
backend/db.js
```

Replace:

```javascript
password: 'YOUR_MYSQL_PASSWORD'
```

with your actual MySQL password.

Example:

```javascript
password: 'root123'
```

---

# Running the Backend Server

Inside backend folder run:

```bash
node server.js
```

If successful, terminal will display:

```plaintext
Server running on port 5000
```

---

# Running the Frontend

Open:

```plaintext
frontend/index.html
```

in your browser.

OR

Use VS Code Live Server Extension.

---

# API Endpoints

## Get All Tasks

```http
GET /tasks
```

## Add Task

```http
POST /tasks
```

## Update Task

```http
PUT /tasks/:id
```

## Delete Task

```http
DELETE /tasks/:id
```

---

# How the Project Works

1. User enters a task in the frontend.
2. Frontend sends request to Node.js backend.
3. Backend processes request and stores data in MySQL.
4. Tasks are fetched and displayed dynamically.

---

# Expected Outcome

By completing this project, you will learn:

- Full-stack web development
- Backend API creation
- Database integration
- CRUD operations
- Client-server communication
- Responsive web design

---

# Future Improvements

- User Login & Signup
- JWT Authentication
- Task Priority Levels
- Due Dates
- Dark Mode
- Real-time Updates using WebSockets
- Deployment on Vercel or Netlify

---


# Author

Nidhish Soni