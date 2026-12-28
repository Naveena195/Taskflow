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

## AI Development Experience – Code0

Code0 was used as an AI development assistant during the development of TaskFlow. It helped me understand the project architecture, review code quality, identify potential issues, and prepare testing strategies.

I used Code0 as a supporting development tool rather than relying on it to complete the entire project. I independently reviewed its suggestions, tested the application's functionality, and verified important results.

### Specific Tasks Performed Using Code0

**1. Backend Architecture Analysis and Code Review**

- Reviewed the Express.js backend structure, including routes, controllers, models, and error-handling middleware.
- Analyzed API request flow, validation, and error handling.
- Identified potential backend improvements.

**2. Frontend Architecture Analysis and Code Review**

- Reviewed React components and Axios API integration.
- Analyzed task creation, editing, deletion, search, and filtering functionality.
- Identified possible improvements in loading states, error handling, and component organization.

**3. Testing Strategy and Edge-Case Analysis**

- Generated a testing checklist for backend CRUD operations and invalid inputs.
- Identified edge cases involving missing values, invalid task IDs, database failures, and API errors.
- Used the checklist to understand additional scenarios that should be tested.

**4. Overall Code Quality and Project Structure Review**

- Reviewed the overall MERN project structure and separation of concerns.
- Evaluated security considerations, environment configuration, and deployment readiness.
- Identified optional improvements for maintainability and future development.

### My Learning and Experience

Using Code0 helped me understand how AI-assisted development tools can support software engineering tasks such as code analysis, debugging preparation, testing, and code review.

I also learned the importance of independently verifying AI-generated suggestions instead of accepting them without testing.

For more details, see [CODE0_ACTIVITY_LOG.md](CODE0_ACTIVITY_LOG.md).
