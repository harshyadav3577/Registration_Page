import "./ForgotPassword.css";
import heroImage from "../assets/hero.png";

import { Link } from "react-router-dom";
import { useState } from "react";

import { FaBrain, FaEnvelope } from "react-icons/fa";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email) {

      setError("Email is required");

      return;

    }

    const emailRegex =
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

    if (!emailRegex.test(email)) {

      setError("Enter a valid email address");

      return;

    }

    setSuccess("Verification code sent successfully!");

  };

  return (

    <div className="forgot-page">

      {/* LEFT PANEL */}

      <div className="left-panel">

        <div className="logo">

          <FaBrain />

          <span>AI Education</span>

        </div>

        <div className="left-content">

          <h1>

            Forgot Your Password?

          </h1>

          <p>

            Enter your registered email address and we'll
            send you a verification code to reset your password.

          </p>

        </div>

        <img
          src={heroImage}
          alt="Forgot Password"
          className="hero-image"
        />

      </div>

      {/* RIGHT PANEL */}

      <div className="right-panel">

        <form
          className="forgot-card"
          onSubmit={handleSubmit}
        >

          <h2>Forgot Password</h2>

          <p>
            Enter your email to receive the reset code.
          </p>

          <div className="input-box">

            <FaEnvelope />

            <input
              type="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>

          {error &&

            <small className="error">

              {error}

            </small>

          }

          {success &&

            <small className="success">

              {success}

            </small>

          }

          <button>

            Send Code

          </button>

          <div className="bottom-text">

            <Link to="/login">

              ← Back to Login

            </Link>

          </div>

        </form>

      </div>

    </div>

  );

}

export default ForgotPassword;