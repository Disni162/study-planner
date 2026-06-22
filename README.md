# Smart Study Planner - Backend API (MERN + TypeScript)

## 📌 Project Overview

This is the backend service for the **Smart Study Planner** full-stack web application developed using **Node.js, Express.js, TypeScript, and MongoDB**.

The system follows a **client-server architecture** and provides secure RESTful APIs for authentication, user management, subjects, tasks, and AI-powered study plan generation.

It is built following **Rapid Application Development (RAD) principles**, focusing on iterative development, scalability, and maintainability.

---

## 🎯 Learning Objectives Achieved

* Full-stack backend development using MERN + TypeScript
* Implementation of RESTful APIs
* Secure authentication and authorization
* Database modeling using MongoDB & Mongoose
* Cloud-ready backend deployment
* Industry-standard coding practices

---

## ⚙️ Technologies Used

* Node.js
* Express.js
* TypeScript
* MongoDB (Mongoose)
* JWT (Authentication)
* bcryptjs (Password Encryption)
* dotenv
* CORS

---

## 🏗️ System Architecture

* Client: React Frontend
* Server: Node.js + Express API
* Database: MongoDB Atlas
* Authentication: JWT-based secure token system

---

## 📁 Project Structure

```id="q8m7jj"
backend/
│
├── src/
│   ├── controllers/      # Business logic
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── middleware/       # Auth & error handling
│   ├── config/           # DB connection
│   ├── utils/            # Helper functions
│   └── app.ts            # Main server entry
│
├── .env
├── package.json
└── tsconfig.json
```

---

## 🔐 Authentication & Security

* JWT-based authentication system
* Role-based access control (Admin / Student)
* Password hashing using bcryptjs
* Protected API routes using middleware
* Secure environment variable handling (.env)

---

## 📦 API Endpoints

### 🔑 Auth Routes

```id="c7v7qv"
POST /api/auth/register   - User registration
POST /api/auth/login      - User login
```

---

### 👤 User Management (Admin)

```id="v8m9sa"
GET    /api/users         - Get all users
DELETE /api/users/:id     - Delete user
```

---

### 📚 Subject Management

```id="k9d2qs"
GET    /api/subjects      - Get all subjects
POST   /api/subjects      - Create subject
PUT    /api/subjects/:id  - Update subject
DELETE /api/subjects/:id  - Delete subject
```

---

### 📝 Task Management

```id="t3m8pa"
GET    /api/tasks         - Get all tasks
POST   /api/tasks         - Create task
PUT    /api/tasks/:id     - Update task
DELETE /api/tasks/:id     - Delete task
```

---

### 🤖 AI Feature

```id="a9x2lm"
POST /api/ai/generate-plan
Description: Generates AI-powered personalized study plans based on user input.
```

---

## ⚙️ Setup Instructions

### 1. Install Dependencies

```bash id="z1k9dd"
npm install
```

---

### 2. Create Environment File

```env id="m4n7pp"
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
```

---

### 3. Run Project (Development Mode)

```bash id="p8x2kk"
npm run dev
```

---

## 🌐 Deployment

### Backend Hosting

* Render / Railway

### Database

* MongoDB Atlas

### Example API URL

```
https://smart-study-planner-api.onrender.com
```

---

## 🚀 Key Features

* Secure JWT Authentication
* Role-Based Authorization (Admin / Student)
* CRUD operations for Subjects & Tasks
* AI Study Plan Generation
* RESTful API Design
* Scalable TypeScript Architecture
* Cloud-ready deployment

---

## 🧠 Advanced Feature (AI Integration)

This backend includes an AI-powered study plan generator using external APIs (such as Gemini or OpenAI).

It dynamically creates personalized study schedules based on user input, improving learning efficiency.

---

## 📊 Evaluation Readiness

This backend fulfills:

* REST API Design requirements
* Secure authentication (JWT + bcrypt)
* MongoDB data modeling
* TypeScript implementation
* AI-based advanced feature
* Cloud deployment readiness

---

## 👨‍💻 Author

Disni Maleesha
GDSE74 – Software Engineering Student
Rapid Application Development (RAD) Final Project
