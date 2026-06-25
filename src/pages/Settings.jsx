import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Settings() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] =
    useState(true);

  useEffect(() => {
    const savedTheme =
      localStorage.getItem("darkMode");

    const savedNotifications =
      localStorage.getItem("notifications");

    if (savedTheme === "true") {
      setDarkMode(true);
      document.body.classList.add("dark");
    }

    if (savedNotifications !== null) {
      setNotifications(
        savedNotifications === "true"
      );
    }
  }, []);

  const handleDarkMode = () => {
    const newValue = !darkMode;

    setDarkMode(newValue);

    localStorage.setItem(
      "darkMode",
      newValue
    );

    if (newValue) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  };

  const handleNotifications = () => {
    const newValue = !notifications;

    setNotifications(newValue);

    localStorage.setItem(
      "notifications",
      newValue
    );
  };

  const logout = () => {
    localStorage.removeItem(
      "teacherEmail"
    );

    navigate("/teacher-login");
  };

  return (
    <div className="settings-container">

      <div className="settings-card">

        <h1>
          ⚙ Settings
        </h1>

        <div className="setting-item">

          <span>
            🌙 Dark Mode
          </span>

          <label className="switch">

            <input
              type="checkbox"
              checked={darkMode}
              onChange={handleDarkMode}
            />

            <span className="slider"></span>

          </label>

        </div>

        <div className="setting-item">

          <span>
            🔔 Notifications
          </span>

          <label className="switch">

            <input
              type="checkbox"
              checked={notifications}
              onChange={
                handleNotifications
              }
            />

            <span className="slider"></span>

          </label>

        </div>

        <div className="setting-item">

          <span>
            🌐 Language
          </span>

          <strong>
            English
          </strong>

        </div>

        <div className="setting-item">

          <span>
            👤 Edit Profile
          </span>

          <button
            className="settings-btn"
            onClick={() =>
              navigate("/teacher-profile")
            }
          >
            Open
          </button>

        </div>

        <div className="setting-item">

          <span>
            ℹ About EduPortal
          </span>

          <strong>
            v1.0
          </strong>

        </div>

        <button
          className="logout-settings"
          onClick={logout}
        >
          🚪 Logout
        </button>

      </div>

    </div>
  );
}

export default Settings;