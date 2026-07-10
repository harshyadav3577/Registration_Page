import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import AccessDenied from "./pages/AccessDenied";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleProtectedRoute from "./routes/RoleProtectedRoute";

// Temporary Pages
const Admin = () => <h1>Admin Dashboard</h1>;
const Teacher = () => <h1>Teacher Dashboard</h1>;
const Student = () => <h1>Student Dashboard</h1>;
const Employer = () => <h1>Employer Dashboard</h1>;
const Employee = () => <h1>Employee Dashboard</h1>;

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public Routes */}

        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/access-denied"
          element={<AccessDenied />}
        />

        {/* Admin */}

        <Route
          path="/admin"
          element={
            <RoleProtectedRoute
              allowedRoles={["Admin"]}
            >
              <Admin />
            </RoleProtectedRoute>
          }
        />

        {/* Teacher */}

        <Route
          path="/trainer"
          element={
            <RoleProtectedRoute
              allowedRoles={[
                "Teacher",
                "Admin",
              ]}
            >
              <Teacher />
            </RoleProtectedRoute>
          }
        />

        {/* Student */}

        <Route
          path="/student"
          element={
            <RoleProtectedRoute
              allowedRoles={[
                "Student",
                "Admin",
              ]}
            >
              <Student />
            </RoleProtectedRoute>
          }
        />

        {/* Employer */}

        <Route
          path="/employer"
          element={
            <RoleProtectedRoute
              allowedRoles={[
                "Employer",
                "Admin",
              ]}
            >
              <Employer />
            </RoleProtectedRoute>
          }
        />

        {/* Employee */}

        <Route
          path="/employee"
          element={
            <RoleProtectedRoute
              allowedRoles={[
                "Employee",
                "Admin",
              ]}
            >
              <Employee />
            </RoleProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;