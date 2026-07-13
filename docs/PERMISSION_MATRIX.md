# Role-Based Access Control (RBAC) Permission Matrix

## Supported Roles

- 👨‍🎓 Student
- 👨‍🏫 Teacher
- 🏢 Employer
- 👨‍💼 Employee
- 👑 Admin

---

## Permission Matrix

| Feature | Student | Teacher | Employer | Employee | Admin |
|----------|:-------:|:-------:|:---------:|:--------:|:-----:|
| Register | ✅ | ✅ | ✅ | ✅ | ✅ |
| Login | ✅ | ✅ | ✅ | ✅ | ✅ |
| Forgot Password | ✅ | ✅ | ✅ | ✅ | ✅ |
| View Trainer Dashboard | ❌ | ✅ | ❌ | ❌ | ✅ |
| Session Management | ❌ | ✅ | ❌ | ❌ | ✅ |
| Create Session | ❌ | ✅ | ❌ | ❌ | ✅ |
| Edit Session | ❌ | ✅ | ❌ | ❌ | ✅ |
| Delete Session | ❌ | ✅ | ❌ | ❌ | ✅ |
| Join Session | ✅ | ❌ | ❌ | ❌ | ✅ |
| Upload Recording | ❌ | ✅ | ❌ | ❌ | ✅ |
| View Recordings | ✅ | ✅ | ❌ | ❌ | ✅ |
| Download Recording | ✅ | ✅ | ❌ | ❌ | ✅ |
| Delete Recording | ❌ | ✅ | ❌ | ❌ | ✅ |
| Mark Attendance | ✅ | ❌ | ❌ | ❌ | ✅ |
| View Attendance | ✅ (Own) | ✅ | ❌ | ❌ | ✅ |
| Update Attendance | ✅ | ❌ | ❌ | ❌ | ✅ |
| User Management | ❌ | ❌ | ❌ | ❌ | ✅ |
| Access Admin Panel | ❌ | ❌ | ❌ | ❌ | ✅ |

---

## Security Features

- JWT Authentication
- Password Encryption (bcrypt)
- Role-Based Authorization (RBAC)
- Protected Frontend Routes
- Protected Backend APIs
- Duplicate Attendance Prevention
- Attendance Duration Calculation

---

## Route Protection

| Route | Allowed Roles |
|--------|---------------|
| /trainer | Teacher, Admin |
| /student | Student, Admin |
| /admin | Admin |
| /attendance | Student, Teacher, Admin |
| /recordings | Teacher, Admin |

---

## API Protection

Authentication is required for all protected APIs.

Authorization is enforced using Role-Based Access Control middleware.

Example:

```
Student
        ↓
/admin
        ↓
403 Access Denied
```

```
Teacher
        ↓
/trainer
        ↓
Access Granted
```

```
Admin
        ↓
All Modules
        ↓
Access Granted
```