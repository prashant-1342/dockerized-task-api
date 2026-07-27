# Task API

A Dockerized REST API for managing tasks using **Node.js**, **Express**, and **PostgreSQL**. The project follows the **Repository Pattern**, making it easy to switch database implementations without changing the application logic.

## 📸 Preview

### Docker Containers
![Docker Containers](image.png)

### API Response
![API Response](image2.png)

---

## ✨ Features

- RESTful CRUD API
- PostgreSQL database
- Docker & Docker Compose support
- Repository Pattern architecture
- Automatic database initialization
- Persistent database storage using Docker volumes
- Seed data on first startup
- Environment variable configuration
- Clean and modular project structure

---

## 🛠 Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Docker
- Docker Compose
- pg

---

## 📂 Project Structure

```text
.
├── db
│   └── taskRepository.js
├── init.sql
├── server.js
├── Dockerfile
├── docker-compose.yml
├── package.json
├── .env.example
└── README.md
```

---

## 🏗 Architecture

The API uses the **Repository Pattern** to separate database operations from the application logic.

```
Client
   │
   ▼
Express Routes
   │
   ▼
Task Repository
   │
   ▼
PostgreSQL
```

Because all database queries live inside `taskRepository.js`, the storage layer can be replaced without modifying the API routes.

---

## 🚀 Getting Started

### Prerequisites

- Docker Desktop
- Git

### Clone the Repository

```bash
git clone https://github.com/prashant-1342/dockerized-task-api

cd task-api
```

### Create Environment File

```bash
cp .env.example .env
```

### Build and Start

```bash
docker compose up --build
```

The command will:

- Build the Node.js application
- Start PostgreSQL
- Create the required database table
- Seed sample tasks (only if the table is empty)

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/stats` | Task statistics |
| GET | `/health` | Health check |

---

## 💾 Persistent Storage

PostgreSQL data is stored inside a named Docker volume, allowing data to survive container recreation.

Example:

```bash
docker compose down
docker compose up
```

Previously created tasks will still be available after restarting the containers.

---

## 🌱 Database Initialization

On the first startup:

- PostgreSQL creates the database.
- `init.sql` creates the required tables.
- Sample tasks are inserted if the database is empty.

---

## ⚙️ Environment Variables

Create a `.env` file from the example configuration.

```bash
cp .env.example .env
```

Example:

```env
DATABASE_URL=postgres://postgres:password@db:5432/tasksdb
PORT=3000
```

---

## 🧪 Testing the API

Retrieve all tasks:

```bash
curl http://localhost:3000/tasks
```

Create a task:

```bash
curl -X POST http://localhost:3000/tasks \
-H "Content-Type: application/json" \
-d '{"title":"Learn Docker"}'
```

---

## 📖 Repository Pattern

The project keeps database operations isolated from the rest of the application.

This allows different databases (SQLite, PostgreSQL, MySQL, etc.) to be used by replacing only the repository implementation while leaving the API unchanged.

---

## 🤝 Contributing

Contributions are welcome. Feel free to fork the repository, open issues, or submit pull requests to improve the project.

---

## 📄 License

This project is licensed under the MIT License.