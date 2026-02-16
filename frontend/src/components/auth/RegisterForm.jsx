import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./RegisterForm.css";

const RegisterForm = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register-form-container">
      <form
        className="card"
        onSubmit={handleSubmit}
        style={{ maxWidth: 420, width: "100%" }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          Create Account
        </h2>

        {error && <div className="error-message">{error}</div>}

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontWeight: 500, marginBottom: 4 }}>
            Full Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="John Doe"
            className="form-input"
            required
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontWeight: 500, marginBottom: 4 }}>
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className="form-input"
            required
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", fontWeight: 500, marginBottom: 4 }}>
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            className="form-input"
            required
            minLength={6}
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%" }}
        >
          Register
        </button>

        <p
          style={{
            textAlign: "center",
            fontSize: "0.97rem",
            color: "#666",
            marginTop: 16,
          }}
        >
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{
              color: "var(--brand)",
              cursor: "pointer",
              textDecoration: "underline",
              fontWeight: 500,
            }}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;
