import React, { useState } from "react";
import "./LoginSignupForm.css";

function LoginSignupForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    gender: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      if (!formData.email || !formData.password) {
        alert("Please fill in all login fields!");
        return;
      }
      alert(`Welcome back, ${formData.email}!`);
    } else {
      const { name, email, password, confirmPassword, agree } = formData;

      if (!name || !email || !password || !confirmPassword) {
        alert("Please fill all required fields!");
        return;
      }
      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }
      if (!agree) {
        alert("You must agree to the terms!");
        return;
      }
      alert(`Account created successfully for ${name}!`);
    }

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      gender: "",
      agree: false,
    });
  };

  return (
    <div className="form-container">
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              placeholder="Phone Number (optional)"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
            <div className="gender">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                />{" "}
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />{" "}
                Female
              </label>
            </div>
          </>
        )}

        <input
          type="email"
          placeholder="Email Address"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        {!isLogin && (
          <input
            type="password"
            placeholder="Confirm Password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        )}

        {!isLogin && (
          <label className="terms">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
            />
            I agree to the Terms & Conditions
          </label>
        )}

        <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
      </form>

      <p>
        {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
        <span
          className="switch-link"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Sign up here" : "Login here"}
        </span>
      </p>
    </div>
  );
}

export default LoginSignupForm;
