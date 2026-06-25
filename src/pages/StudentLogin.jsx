import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [schoolCode, setSchoolCode] = useState("");
  const [classCode, setClassCode] = useState("");

  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");

    if (
      !email ||
      !password ||
      !schoolCode ||
      !classCode
    ) {
      setError("Please fill all fields.");
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    const classes =
      JSON.parse(
        localStorage.getItem("classes")
      ) || [];

    const validClass = classes.find(
      (cls) =>
        cls.schoolCode ===
          schoolCode.toUpperCase() &&
        cls.classCode ===
          classCode.toUpperCase()
    );

    if (!validClass) {
      setError(
        "Invalid School Code or Join Code."
      );
      return;
    }

    localStorage.setItem(
      "studentEmail",
      email
    );

    localStorage.setItem(
      "studentSchoolCode",
      schoolCode.toUpperCase()
    );

    localStorage.setItem(
      "studentClassCode",
      classCode.toUpperCase()
    );

    navigate("/student-dashboard");
  };

  return (
    <div className="teacher-container">
      <div className="teacher-card">

        <h1>👨‍🎓 Student Login</h1>

        <p>
          Join your classroom using codes.
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="School Code"
          value={schoolCode}
          onChange={(e) =>
            setSchoolCode(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Class Join Code"
          value={classCode}
          onChange={(e) =>
            setClassCode(e.target.value)
          }
        />

        {error && (
          <p className="error-text">
            {error}
          </p>
        )}

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default StudentLogin;