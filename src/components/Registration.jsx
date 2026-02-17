import React, { useState, useEffect } from "react";
import "./Registration.css";

const Registration = () => {

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    retypePassword: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");
  const [isValid, setIsValid] = useState(false);

  // 🔍 Validation Logic
  useEffect(() => {
    const newErrors = {};
    const { username, email, password, retypePassword } = formData;

    // Username
    if (username.trim().length < 9) {
      newErrors.username = "Username must be at least 9 characters";
    }

    // Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Password Strength
    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      setPasswordStrength("Weak");
    } else if (password.match(/^(?=.*[A-Z])(?=.*\d).+$/)) {
      setPasswordStrength("Strong");
    } else {
      setPasswordStrength("Medium");
    }

    // Match Password
    if (password !== retypePassword) {
      newErrors.retypePassword = "Passwords do not match";
    }

    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);

  }, [formData]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("🎉 Account Created Successfully!");
  };

  const handleReset = () => {
    setFormData({
      username: "",
      email: "",
      password: "",
      retypePassword: ""
    });
    setErrors({});
    setIsValid(false);
    setPasswordStrength("");
  };

  return (
    <div className="container">
      <div className="card">

        <h2 className="title">Create Account</h2>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
            />
            <small>{errors.username}</small>
          </div>

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            <small>{errors.email}</small>
          </div>

          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            <small>{errors.password}</small>

            {passwordStrength && (
              <p className={`strength ${passwordStrength.toLowerCase()}`}>
                Strength: {passwordStrength}
              </p>
            )}

            <button
              type="button"
              className="toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="input-group">
            <input
              type="password"
              name="retypePassword"
              placeholder="Retype Password"
              value={formData.retypePassword}
              onChange={handleChange}
            />
            <small>{errors.retypePassword}</small>
          </div>

          <div className="buttons">
            <button
              type="submit"
              disabled={!isValid}
              className="submit-btn"
            >
              Submit
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="reset-btn"
            >
              Reset
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default Registration;
