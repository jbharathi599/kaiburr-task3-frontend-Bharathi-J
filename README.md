# 🧩 Kaiburr Task Manager – Task 3 (React + Ant Design UI)

### 📘 Overview

This is the **frontend for Task 3** of the Kaiburr Assessment.  
It provides a simple web interface to create, view, run, and delete tasks managed by the Java Spring Boot backend from Task 1.

---

### ⚙️ Features

- Create new tasks  
- Display all tasks fetched from the backend  
- Run (execute) tasks  
- Delete tasks  
- Clean and responsive UI using **Ant Design**

---

### 🏗️ Tech Stack

- React (JavaScript)
- Ant Design (UI components)
- React DOM
- Fetch API for backend communication

---

## 📁 Project Structure

```
kaiburr-task3-frontend-Bharathi-J/
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── index.tsx
│   └── react-app-env.d.ts
├── .gitignore
├── Dockerfile
├── package-lock.json
├── package.json
├── tsconfig.json
└── README.md
```

---

### 🚀 Setup & Run Instructions

#### 1️⃣ Prerequisites ✅

- **Node.js** (v16 or newer)
- **npm**
- Backend (Task 1) running on  
  **http://localhost:30080/api/tasks**

#### 2️⃣ Installation 📦

```bash
# Clone the repository
git clone https://github.com/jbharathi599/kaiburr-task3-frontend-Bharathi-J.git
cd kaiburr-task3-frontend-Bharathi-J

# Install dependencies
npm install
```

#### 3️⃣ Start the frontend 🚀

```bash
npm start
```

The app will be available at 👉  
**[http://localhost:3000/](http://localhost:3000/)**

---

### 🔗 Backend API Endpoints

| Method | Endpoint                  | Description       |
| ------ | ------------------------- | ----------------- |
| GET    | `/api/tasks`              | Get all tasks     |
| PUT    | `/api/tasks`              | Create a new task |
| DELETE | `/api/tasks/{id}`         | Delete a task     |
| PUT    | `/api/tasks/{id}/execute` | Execute a task    |

> The base URL is configured in the frontend as:
>
> ```js
> const BACKEND_URL = "http://localhost:30080/api/tasks";
> ```

---

### 👨‍💻 Author

**Name:** Bharathi J  
**Project:** Kaiburr Assessment - Task 3  
**Date:** October 2025  
**GitHub:** https://github.com/jbharathi599

---

### 📄 License

This project is part of the Kaiburr Assessment.  
For questions or issues, please contact the author.