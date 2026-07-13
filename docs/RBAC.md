# Role-Based Access Control (RBAC)

## Overview

The AI Education Platform implements Role-Based Access Control (RBAC) to ensure that users can only access resources and features based on their assigned role.

---

# User Roles

- Student
- Teacher
- Employer
- Employee
- Admin

---

# Authentication Flow

1. User registers with a role.
2. Password is encrypted using bcrypt.
3. User logs in using email and password.
4. Server validates credentials.
5. JWT token is generated.
6. Token is returned to the client.
7. Client stores the token in Local Storage.
8. Every protected request sends:

Authorization

Bearer JWT_TOKEN

---

# Authorization Flow

Client Request

↓

JWT Authentication Middleware

↓

Token Validation

↓

User Loaded

↓

Role Middleware

↓

Permission Check

↓

API Access

---

# Backend Middleware

## Authentication Middleware

Responsibilities

- Verify JWT
- Decode Token
- Find User
- Attach User to Request

Example

```javascript
req.user = user;
```

---

## Role Middleware

Responsibilities

- Read req.user.role
- Compare with allowed roles
- Allow or deny access

Example

```javascript
roleMiddleware("Teacher","Admin")
```

---

# Frontend Protection

Protected Routes

- Trainer Dashboard
- Admin Dashboard
- Student Dashboard

Unauthorized users are redirected to:

```
/access-denied
```

---

# Attendance Security

Protected APIs

```
POST /attendance/mark
GET /attendance/session/:sessionId
GET /attendance/student/:studentId
PUT /attendance/update
```

Duplicate attendance is prevented using a MongoDB unique index.

Attendance duration is calculated automatically.

---

# Recording Security

Only Teacher and Admin can

- Upload Recording
- Delete Recording

Students can

- View Recording
- Download Recording

---

# Security Features

- JWT Authentication
- bcrypt Password Encryption
- Role-Based Authorization
- Protected Routes
- Protected APIs
- Duplicate Attendance Prevention
- Attendance Duration Calculation

---

# Future Enhancements

- Refresh Tokens
- Email Verification
- Multi-Factor Authentication (MFA)
- OAuth Login (Google/Microsoft)
- Audit Logs
- Permission Management Panel

---

# Developed By

Harshavardhan Yadav

Java Backend Developer