import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/axios";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const response = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      // Save Token
      localStorage.setItem("token", response.data.token);

      // Save Role
      localStorage.setItem("role", response.data.user.role);

      // Save User
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("Login Successful");

      // Redirect based on role
      switch (response.data.user.role) {
        case "Admin":
          navigate("/admin");
          break;

        case "Teacher":
          navigate("/trainer");
          break;

        case "Student":
          navigate("/student");
          break;

        case "Employer":
          navigate("/employer");
          break;

        case "Employee":
          navigate("/employee");
          break;

        default:
          navigate("/");
      }

    } catch (error) {

      alert(
        error.response?.data?.message ||
          "Login Failed"
      );

    }
  };

  return (
    <div className="login-page">

      <form
        className="login-card"
        onSubmit={handleLogin}
      >

        <h1>Welcome Back</h1>

        <p>
          Login to continue your AI Education
          journey.
        </p>

        <div className="input-group">

          <label>Email Address</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

        </div>

        <div className="input-group">

          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

        </div>

        <div className="login-options">

          <label>
            <input type="checkbox" />
            Remember Me
          </label>

          <Link to="/forgot-password">
            Forgot Password?
          </Link>

        </div>

        <button
          type="submit"
          className="login-btn"
        >
          Login
        </button>

        <p className="register-link">

          Don't have an account?

          <Link to="/register">
            {" "}
            Register
          </Link>

        </p>

      </form>

    </div>
  );
}

export default Login;