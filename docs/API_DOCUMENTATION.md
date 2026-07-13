# API Documentation

## Base URL

http://localhost:5000/api

---

# Authentication APIs

## Register User

POST /auth/register

### Request

```json
{
  "firstName": "Harsha",
  "lastName": "Yadav",
  "email": "student@gmail.com",
  "password": "Test@123",
  "role": "Student"
}
```

### Response

```json
{
  "message": "User Registered Successfully"
}
```

---

## Login

POST /auth/login

### Request

```json
{
  "email": "student@gmail.com",
  "password": "Test@123"
}
```

### Response

```json
{
  "message": "Login Successful",
  "token": "JWT_TOKEN",
  "user": {
    "_id": "...",
    "firstName": "Harsha",
    "role": "Student"
  }
}
```

---

# Recording APIs

## Get All Recordings

GET /recordings

Authorization

Bearer Token

---

## Upload Recording

POST /recordings/upload

Authorization

Bearer Token

Body (form-data)

video : File

title : Java Spring Boot

sessionName : Java Batch A

duration : 02:00 Hr

---

## Delete Recording

DELETE

/recordings/:id

Authorization

Bearer Token

---

## Download Recording

GET

/recordings/download/:id

Authorization

Bearer Token

---

# Attendance APIs

## Mark Attendance

POST

/attendance/mark

Authorization

Bearer Token

### Request

```json
{
  "userId": "USER_ID",
  "sessionId": "SESSION-001",
  "joinTime": "2026-07-13T10:00:00.000Z"
}
```

---

## Get Attendance By Session

GET

/attendance/session/:sessionId

Authorization

Teacher/Admin

---

## Get Attendance By Student

GET

/attendance/student/:studentId

Authorization

Student/Teacher/Admin

---

## Update Attendance

PUT

/attendance/update

Authorization

Student/Admin

### Request

```json
{
  "attendanceId": "ATTENDANCE_ID",
  "leaveTime": "2026-07-13T11:30:00.000Z",
  "status": "Present"
}
```

---

# Authentication

All protected APIs require

Authorization

Bearer JWT_TOKEN