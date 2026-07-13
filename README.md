# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 🎓 AI Education Platform

A full-stack AI-powered Education Platform built using the MERN Stack with Role-Based Access Control (RBAC), JWT Authentication, Session Management, Recording Management, and Attendance Management.

---

# 🚀 Features

## Authentication
- User Registration
- User Login
- Forgot Password
- JWT Authentication
- Password Encryption (bcrypt)

---

## Role-Based Access Control (RBAC)

Supported Roles:

- 👨‍🎓 Student
- 👨‍🏫 Teacher
- 🏢 Employer
- 👨‍💼 Employee
- 👑 Admin

Features

- Protected Routes
- Protected APIs
- Access Denied Page
- Role-based Dashboard Access

---

## Trainer Module

- Trainer Dashboard
- Session Management
- Recording Management
- Attendance Management

---

## Attendance Module

- Mark Attendance
- View Attendance by Session
- View Attendance by Student
- Update Attendance
- Attendance Duration Calculation
- Duplicate Attendance Prevention

---

## Recording Module

- Upload Recording
- Download Recording
- Delete Recording
- View All Recordings

---

# 🛠 Tech Stack

## Frontend

- React.js
- React Router
- Axios
- CSS
- React Icons

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Multer

---

# 📂 Project Structure

```
AI-Education-Register
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   └── server.js
│
├── src
│
├── docs
│
├── postman
│
├── screenshots
│
└── README.md
```

---

# 🔐 Authentication APIs

| Method | Endpoint |
|----------|----------------------------|
| POST | /api/auth/register |
| POST | /api/auth/login |

---

# 📹 Recording APIs

| Method | Endpoint |
|----------|-----------------------------|
| GET | /api/recordings |
| POST | /api/recordings/upload |
| DELETE | /api/recordings/:id |
| GET | /api/recordings/download/:id |

---

# 📅 Attendance APIs

| Method | Endpoint |
|----------|------------------------------------------|
| POST | /api/attendance/mark |
| GET | /api/attendance/session/:sessionId |
| GET | /api/attendance/student/:studentId |
| PUT | /api/attendance/update |

---

# 🔒 Security

- JWT Authentication
- Role-Based Authorization
- Protected APIs
- Password Encryption
- Duplicate Attendance Prevention

---

# 📸 Screenshots

Screenshots are available inside the `screenshots` folder.

---

# 📮 Postman Collection

Available inside the `postman` folder.

---

# 📄 Documentation

Available inside the `docs` folder.

---

# 👨‍💻 Developed By

**Harshavardhan Yadav**

Java Backend Developer
