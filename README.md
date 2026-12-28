# TaskFlow – Personal Task Management System

TaskFlow is a full-stack task management application built using the MERN stack. It allows users to create, view, update, delete, search, and organize tasks through a clean and responsive dashboard.

## Features

- Create new tasks with title and description.
- Edit existing tasks.
- Delete tasks.
- Set task priority: Low, Medium, or High.
- Track task status: Pending, In Progress, or Completed.
- Search tasks by title or description.
- Filter tasks by status and priority.
- Dashboard statistics for task progress.
- Form validation and API error handling.
- Responsive user interface.

## Technology Stack

**Frontend**

- React.js
- Vite
- JavaScript
- Axios
- CSS
- Lucide React

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
TaskFlow/
├── client/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local Vite URL shown in your terminal, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint         | Description        |
| ------ | ---------------- | ------------------ |
| GET    | `/api/tasks`     | Retrieve all tasks |
| POST   | `/api/tasks`     | Create a task      |
| PUT    | `/api/tasks/:id` | Update a task      |
| DELETE | `/api/tasks/:id` | Delete a task      |

## Testing

The application was manually tested for:

- Task creation and retrieval.
- Task editing and status updates.
- Task deletion.
- MongoDB data persistence.
- Invalid input validation.
- Search and filtering.
- Responsive layout.

## Developer Tools

Visual Studio Code and the Code0 extension were used during development for code understanding and development assistance. Specific activities and verification outcomes are documented separately.

## Future Improvements

- User authentication and authorization.
- Task due dates and reminders.
- Task sorting and pagination.
- Deployment to cloud hosting.

## Author

Developed as a full-stack MERN application project.

## Application Screenshots

### 1. TaskFlow Dashboard

![TaskFlow Dashboard](screenshots/dashboard.png)

### 2. Add New Task

![Add Task](screenshots/Add_task.png)

### 3. Update Tasks

![Search and Filter](Status_updation.png)

### 4. Edit Task

![Edit Task](screenshots/Modify_task.png)
