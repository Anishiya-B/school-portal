import { useNavigate } from "react-router-dom";

function TeacherDashboard() {
  const navigate = useNavigate();

  const teacherEmail =
    localStorage.getItem("teacherEmail") ||
    "teacher@gmail.com";

  const homeworks =
    JSON.parse(localStorage.getItem("homeworks")) || [];

  return (
    <div className="teacher-layout">

      {/* Sidebar */}

      <div className="sidebar">

        <h2>⬢ EduPortal</h2>

        <button>
          🏠 Dashboard
        </button>

        <button
          onClick={() =>
            navigate("/homework-upload")
          }
        >
          📝 Upload Homework
        </button>

        <button
          onClick={() =>
            navigate("/homework-history")
          }
        >
          📚 Homework History
        </button>

        <button
          onClick={() =>
            navigate("/class-system")
          }
        >
          👥 Classes
        </button>

          <button
  onClick={() =>
    navigate("/view-submissions")
  }
>
  📄 View Submissions
</button>

        <button
          onClick={() =>
            navigate("/teacher-profile")
          }
        >
          👤 Profile
        </button>

        <button
  onClick={() =>
    navigate("/settings")
  }
>
  ⚙ Settings
</button>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem(
              "teacherEmail"
            );

            navigate("/teacher-login");
          }}
        >
          🚪 Logout
        </button>

      </div>

      {/* Content */}

      <div className="dashboard-content">

        <div className="profile-card">

          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Teacher"
            className="profile-img"
          />

          <h2>
            Welcome Back 👋
          </h2>

          <p>
            {teacherEmail}
          </p>

        </div>

        {/* Quick Stats */}

        <div className="stats-grid">

          <div className="stat-box">
            <h3>
              {homeworks.length}
            </h3>

            <p>
              Assignments
            </p>
          </div>

          <div className="stat-box">
            <h3>5</h3>

            <p>
              Classes
            </p>
          </div>

          <div className="stat-box">
            <h3>180</h3>

            <p>
              Students
            </p>
          </div>

        </div>

        {/* Recent Homework */}

        <div className="recent-section">

          <h2>
            Recent Homework
          </h2>

          {homeworks.length === 0 ? (
            <p className="empty">
              No homework uploaded yet.
            </p>
          ) : (
            homeworks
              .slice(-3)
              .reverse()
              .map((hw, index) => (
                <div
                  className="recent-card"
                  key={index}
                >
                  <strong>
                    {hw.subject}
                  </strong>

                  <p>
                    {hw.className}
                    {" - "}
                    {hw.section}
                  </p>
                </div>
              ))
          )}

        </div>

      </div>

    </div>
  );
}

export default TeacherDashboard;