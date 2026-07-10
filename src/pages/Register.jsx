import "./Register.css";
import heroImage from "../assets/hero.png";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/axios";

import {
  FaBrain,
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaApple,
  FaFacebookF,
} from "react-icons/fa";

function Register() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordStrength, setPasswordStrength] = useState("");

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({

  firstName: "",

  lastName: "",

  email: "",

  role: "Student",

  password: "",

  confirmPassword: ""

});

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({

      ...formData,

      [name]: value,

    });

    if (name === "password") {

      let strength = "Weak";

      if (
        value.length >= 8 &&
        /[A-Z]/.test(value) &&
        /[a-z]/.test(value) &&
        /\d/.test(value) &&
        /[^A-Za-z0-9]/.test(value)
      ) {

        strength = "Strong";

      } else if (value.length >= 6) {

        strength = "Medium";

      }

      setPasswordStrength(strength);

    }

  };

  const handleRegister = async (e) => {

    e.preventDefault();

    const newErrors = {};

    if (!formData.firstName.trim()) {

      newErrors.firstName = "First Name is required";

    }

    if (!formData.lastName.trim()) {

      newErrors.lastName = "Last Name is required";

    }

    if (!formData.email) {

      newErrors.email = "Email is required";

    }

    else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {

      newErrors.email = "Enter a valid email";

    }

    if (!formData.password) {

      newErrors.password = "Password is required";

    }

    else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
        formData.password
      )
    ) {

      newErrors.password =
        "Password must contain uppercase, lowercase, number and special character.";

    }

    if (formData.confirmPassword !== formData.password) {

      newErrors.confirmPassword =
        "Passwords do not match";

    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {

  try {

    const response = await API.post("/auth/register", {

  firstName: formData.firstName,

  lastName: formData.lastName,

  email: formData.email,

  password: formData.password,

  role: formData.role,

});

    alert(response.data.message);

    navigate("/login");

  } catch (error) {

    alert(

      error.response?.data?.message ||

      "Registration Failed"

    );

  }

}

  };

  return (

    <div className="register-page">

      {/* LEFT PANEL */}

      <div className="left-panel">

        <div className="logo">

          <FaBrain />

          <span>AI Education</span>

        </div>

        <div className="left-content">

          <h1>

            Join The Future Of

            <span> AI Education</span>

          </h1>

          <p>

            Experience AI-powered education with personalized learning,
            intelligent recommendations and real-time progress tracking.

          </p>
                    <div className="feature-card">
            <span>📚</span>
            <div>
              <h3>Smart Learning</h3>
              <p>Personalized AI learning paths for every student.</p>
            </div>
          </div>

          <div className="feature-card">
            <span>📈</span>
            <div>
              <h3>Track Progress</h3>
              <p>Monitor your learning journey with real-time analytics.</p>
            </div>
          </div>

          <div className="feature-card">
            <span>🤖</span>
            <div>
              <h3>AI Assistance</h3>
              <p>Get instant AI support whenever you need help.</p>
            </div>
          </div>

        </div>

        <div className="hero-section">
          <img
            src={heroImage}
            alt="AI Education"
            className="hero-image"
          />
        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="right-panel">

        <form
          className="register-card"
          onSubmit={handleRegister}
        >

          <h2>Create Account</h2>

          <p className="subtitle">
            Start your AI learning journey today.
          </p>

          <div className="row">

            <div className="input-group">

              <label>First Name</label>

              <div className="input-box">

                <FaUser />

                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                />

              </div>

              {errors.firstName && (
                <small className="error">
                  {errors.firstName}
                </small>
              )}

            </div>

            <div className="input-group">

              <label>Last Name</label>

              <div className="input-box">

                <FaUser />

                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                />

              </div>

              {errors.lastName && (
                <small className="error">
                  {errors.lastName}
                </small>
              )}

            </div>

          </div>

          <div className="input-group">

            <label>Email Address</label>

            <div className="input-box">

              <FaEnvelope />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />

            </div>

            {errors.email && (
              <small className="error">
                {errors.email}
              </small>
            )}

          </div>
          <div className="input-group">

  <label>Role</label>

  <div className="input-box">

    <FaUser />

    <select
      name="role"
      value={formData.role}
      onChange={handleChange}
    >
      <option value="Student">Student</option>
      <option value="Teacher">Teacher</option>
      <option value="Employer">Employer</option>
      <option value="Employee">Employee</option>
      <option value="Admin">Admin</option>
    </select>

  </div>

</div>
                    <div className="input-group">

            <label>Password</label>

            <div className="input-box">

              <FaLock />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create Password"
                value={formData.password}
                onChange={handleChange}
              />

              <span
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>

            </div>

            {errors.password && (
              <small className="error">
                {errors.password}
              </small>
            )}

          </div>

          <div className="strength-container">

            <div className="strength-header">

              <span>Password Strength</span>

              <span
                className={`strength-text ${passwordStrength.toLowerCase()}`}
              >
                {passwordStrength}
              </span>

            </div>

            <div className="strength-bar">

              <div
                className={`strength-fill ${passwordStrength.toLowerCase()}`}
              ></div>

            </div>

          </div>

          <div className="input-group">

            <label>Confirm Password</label>

            <div className="input-box">

              <FaLock />

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />

              <span
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>

            </div>

            {errors.confirmPassword && (

              <small className="error">

                {errors.confirmPassword}

              </small>

            )}

          </div>

          <div className="terms">

            <input
              type="checkbox"
              required
            />

            <span>

              I agree to the Terms &
              Conditions

            </span>

          </div>

          <button
            type="submit"
            className="register-btn"
          >

            Create Account

          </button>

          <div className="divider">

            <span>OR</span>

          </div>

          <div className="social-login">

            <button type="button">

              <FaGoogle />

            </button>

            <button type="button">

              <FaFacebookF />

            </button>

            <button type="button">

              <FaApple />

            </button>

          </div>

          <div className="bottom-text">

            Already have an account?

            <Link to="/login">

              Login

            </Link>

          </div>
                  </form>

      </div>

    </div>

  );

}

export default Register;