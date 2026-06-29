# Ziptrrip Todo Application

A full-stack Todo Management Application developed as part of the **Ziptrrip Developer Assignment**. The application provides a modern interface for managing daily tasks with complete CRUD functionality using a React frontend and a Node.js + Express backend.

---

# Tech Stack

### Frontend

* React.js
* Vite
* JavaScript
* CSS3

### Backend

* Node.js
* Express.js

### Storage

* JSON File (`backend/data/todos.json`)

---

# Features

### Task Management

* Add a new todo
* Edit existing todos
* Delete todos
* Mark todos as Active or Completed
* View complete task details

### Todo Attributes

Each task contains:

* Title
* Description
* Priority (High / Medium / Low)
* Due Date & Time
* Status
* Created Timestamp
* Updated Timestamp

### Search & Filtering

* Search todos by title or description
* Filter by Status

  * All
  * Active
  * Completed
* Filter by Priority

  * High
  * Medium
  * Low
* Automatic priority sorting (High → Medium → Low)

### Dashboard

* Dedicated Home Dashboard
* Responsive Todo Cards
* Priority badges
* Due date display
* Status indicator

### Task Details

* Separate Task Details page
* Priority badge
* Due Date & Time
* Remaining time until due
* Overdue detection
* Created timestamp
* Last updated timestamp

### Backend

* Complete CRUD APIs
* JSON file persistence
* RESTful API design

---

# Pages

## Home Dashboard

**URL**

```
http://localhost:5173/
```

Features:

* View all tasks
* Search tasks
* Filter by status
* Filter by priority
* View task details
* Edit tasks
* Delete tasks
* Mark tasks as completed
* Navigate to Add Task page

---

## Add / Edit Todo

**URL**

```
http://localhost:5173/add
```

Features:

* Add new task
* Edit existing task
* Select priority
* Select due date and time

---

## Task Details

Displays complete information about the selected task including:

* Title
* Description
* Priority
* Status
* Due Date & Time
* Remaining time
* Created time
* Last updated time

---

# Backend API Endpoints

| Method | Endpoint     | Description             |
| ------ | ------------ | ----------------------- |
| GET    | `/todos`     | Get all todos           |
| GET    | `/todos/:id` | Get a specific todo     |
| POST   | `/todos`     | Create a new todo       |
| PUT    | `/todos/:id` | Update an existing todo |
| DELETE | `/todos/:id` | Delete a todo           |

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

---

## Backend

```bash
cd backend
npm install
npm start
```

Backend runs at:

```
http://localhost:5000
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# Assumptions

* JSON file storage is used as permitted in the assignment.
* No authentication or authorization is implemented.
* The application focuses on the assignment requirements and clean UI.
* Due date supports both date and time selection.
* Remaining time is calculated dynamically on the Task Details page.

---

# Future Improvements

* User Authentication
* Database Integration (MongoDB/MySQL/PostgreSQL)
* Drag-and-drop task organization
* Categories and Tags
* Dark Mode
* Email Notifications
* Calendar View
* Recurring Tasks
* Responsive Mobile Design
* React Router based navigation

---

# Developed For

**Ziptrrip Developer Assignment**
