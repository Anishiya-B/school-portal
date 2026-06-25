import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";

import { auth } from "../firebase";

function TeacherLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    setEmailError("");
    setPasswordError("");

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    if (!emailRegex.test(email)) {
      setEmailError(
        "Please enter a valid email (example@gmail.com)"
      );
      isValid = false;
    }

    if (password.trim() === "") {
      setPasswordError(
        "Password is required"
      );
      isValid = false;
    }

    if (!isValid) return;

    localStorage.setItem(
      "teacherEmail",
      email
    );

   const schoolCode =
  localStorage.getItem(
    "teacherSchoolCode"
  );

if (schoolCode) {
  navigate("/teacher-dashboard");
} else {
  navigate("/create-school");
}
  };

  const googleLogin = async () => {
    try {
      const provider =
        new GoogleAuthProvider();

      const result =
        await signInWithPopup(
          auth,
          provider
        );

      const user = result.user;

      localStorage.setItem(
        "teacherEmail",
        user.email
      );

      localStorage.setItem(
        "teacherName",
        user.displayName
      );

      navigate("/teacher-dashboard");
    } catch (error) {
      console.log(error);
      alert(
        "Google Login Failed"
      );
    }
  };

  return (
    <div className="teacher-container">
      <div className="teacher-card">
        <h1>👨‍🏫 Teacher Login</h1>

        <p className="teacher-sub">
          Sign in to manage classes and
          upload homework.
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          className={
            emailError
              ? "error-input"
              : ""
          }
          onChange={(e) => {
            setEmail(
              e.target.value
            );
            setEmailError("");
          }}
        />

        {emailError && (
          <p className="error-text">
            {emailError}
          </p>
        )}

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          className={
            passwordError
              ? "error-input"
              : ""
          }
          onChange={(e) => {
            setPassword(
              e.target.value
            );
            setPasswordError("");
          }}
        />

        {passwordError && (
          <p className="error-text">
            {passwordError}
          </p>
        )}

        <a
          href="/"
          className="forgot"
        >
          Forgot Password?
        </a>

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>

        <div className="divider">
          <span>OR</span>
        </div>

        <button
          className="google-btn"
          onClick={googleLogin}
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
          />

          Continue with Google
        </button>
      </div>
    </div>
  );
}

export default TeacherLogin;