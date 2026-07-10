import { Link } from "react-router-dom";

const AccessDenied = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "#f8fafc",
      }}
    >
      <h1 style={{ color: "#dc2626" }}>
        403 - Access Denied
      </h1>

      <p>
        You don't have permission to access this page.
      </p>

      <Link to="/login">
        Back to Login
      </Link>
    </div>
  );
};

export default AccessDenied;