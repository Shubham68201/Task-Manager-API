# 📝 Task Manager API

A RESTful Task Management API built with **Node.js**, **Express.js**, and **MongoDB**. Supports full CRUD operations, task completion tracking, due dates, and categories.

---

## 🚀 Tech Stack

| Layer     | Technology              |
| --------- | ----------------------- |
| Runtime   | Node.js (ESM)           |
| Framework | Express.js              |
| Database  | MongoDB + Mongoose      |
| Testing   | Jest + Supertest        |
| Dev Tools | Nodemon, dotenv, morgan |

---

## 📁 Project Structure

```
task-manager/
├── config/
│   └── db.js               # MongoDB connection
├── controllers/
│   └── taskController.js   # Route logic & business rules
├── middleware/
│   └── errorHandler.js     # Global error handling
├── models/
│   └── Task.js             # Mongoose schema
├── routes/
│   └── taskRoutes.js       # API route definitions
├── tests/
│   ├── setup.js            # Jest setup
│   └── task.test.js        # API integration tests
├── .env                    # Environment variables (not committed)
├── .gitignore
├── package.json
├── server.js               # App entry point
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) (local) or a [MongoDB Atlas](https://cloud.mongodb.com) free cluster

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
NODE_ENV=development
```

> For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### 4. Start the Server

```bash
# Development (with hot reload)
npm run dev

# Production
npm start
```

Server will run at: `http://localhost:5000`

---

## 📡 API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method   | Endpoint                  | Description             |
| -------- | ------------------------- | ----------------------- |
| `GET`    | `/api/tasks`              | Get all tasks           |
| `GET`    | `/api/tasks/:id`          | Get a single task by ID |
| `POST`   | `/api/tasks`              | Create a new task       |
| `PUT`    | `/api/tasks/:id`          | Update task details     |
| `PATCH`  | `/api/tasks/:id/complete` | Mark task as completed  |
| `DELETE` | `/api/tasks/:id`          | Delete a task           |

---

## 🧪 Example Requests

### Create a Task

```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "dueDate": "2024-12-31",
  "category": "Personal"
}
```

### Update a Task

```http
PUT /api/tasks/<task_id>
Content-Type: application/json

{
  "title": "Buy groceries (updated)",
  "description": "Milk, eggs, bread, butter"
}
```

### Mark as Complete

```http
PATCH /api/tasks/<task_id>/complete
```

### Sample Success Response

```json
{
  "success": true,
  "data": {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "dueDate": "2024-12-31T00:00:00.000Z",
    "category": "Personal",
    "createdAt": "2024-01-01T10:00:00.000Z",
    "updatedAt": "2024-01-01T10:00:00.000Z"
  }
}
```

### Sample Error Response

```json
{
  "success": false,
  "message": "Task title cannot be empty"
}
```

---

## ✅ Validation Rules

- **Title** is required — cannot be empty or missing.
- A task **cannot be marked complete** if it is already completed.
- Invalid or non-existent IDs return a `404` response.
- All errors return meaningful JSON messages (no raw stack traces in production).

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

### Test Results

```
Tests:       10 passed, 10 total
Test Suites: 1 passed, 1 total
Time:        ~0.9s
```

### Tests Covered

| #   | Test                                     |
| --- | ---------------------------------------- |
| 1   | Should create a task                     |
| 2   | Should fail to create task without title |
| 3   | Should get all tasks                     |
| 4   | Should get task by ID                    |
| 5   | Should return 404 for non-existent task  |
| 6   | Should update a task                     |
| 7   | Should not update task with empty title  |
| 8   | Should mark task as complete             |
| 9   | Should not mark already completed task   |
| 10  | Should delete a task                     |

### Coverage Report

| File                            | Statements | Branches   | Functions | Lines      |
| ------------------------------- | ---------- | ---------- | --------- | ---------- |
| `models/Task.js`                | 100%       | 100%       | 100%      | 100%       |
| `routes/taskRoutes.js`          | 100%       | 100%       | 100%      | 100%       |
| `controllers/taskController.js` | 81.25%     | 83.33%     | 100%      | 81.25%     |
| `server.js`                     | 70.58%     | 50%        | —         | 80%        |
| `middleware/errorHandler.js`    | 33.33%     | —          | —         | 33.33%     |
| **Overall**                     | **74.69%** | **59.37%** | **60%**   | **76.54%** |

---

## 🌟 Bonus Features

- **Due Dates** — Assign a deadline to any task via the `dueDate` field.
- **Categories** — Organize tasks by category (defaults to `"General"`).
- **Unit Tests** — 10 integration tests written with Jest and Supertest.

---

## 🔑 Key Design Decisions

- **ES Modules (`"type": "module"`)** — Modern import/export syntax used throughout.
- **Controller-Route separation** — Business logic is isolated in controllers, keeping routes clean.
- **Centralized error handler** — All unhandled errors bubble up to a single Express middleware, returning consistent JSON.
- **Mongoose validators** — Schema-level validation ensures data integrity at the database layer.
- **Environment-based logging** — Morgan logger is disabled during testing to keep test output clean.

---

## 📄 License

ISC
