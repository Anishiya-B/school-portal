import { useNavigate } from "react-router-dom";
import { useState } from "react";

function StudentDashboard() {
  const navigate = useNavigate();

  const studentEmail =
    localStorage.getItem("studentEmail") ||
    "student@gmail.com";

  // Get student's school and class codes
  const studentSchool =
    localStorage.getItem("studentSchoolCode");

  const studentClass =
    localStorage.getItem("studentClassCode");

  // Get all homeworks
  const allHomeworks =
    JSON.parse(localStorage.getItem("homeworks")) || [];

  // Filter only this student's homework
  const homeworks = allHomeworks.filter(
    (hw) =>
      hw.schoolCode === studentSchool &&
      hw.classCode === studentClass
  );

  const [completed, setCompleted] = useState(
    JSON.parse(
      localStorage.getItem("completedHomework")
    ) || []
  );

  const markCompleted = (id) => {
    if (completed.includes(id)) return;

    const updated = [...completed, id];

    setCompleted(updated);

    localStorage.setItem(
      "completedHomework",
      JSON.stringify(updated)
    );
  };

  const pending = homeworks.filter(
    (hw) => !completed.includes(hw.id)
  );

  return (
    <div className="teacher-layout">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>⬢ EduPortal</h2>

        <button>
          📚 Dashboard
        </button>

        <button>
          ⏳ Pending
        </button>

        <button>
          ✅ Completed
        </button>

        <button>
          📢 Notices
        </button>

        <button>
          👤 Profile
        </button>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem(
              "studentEmail"
            );

            localStorage.removeItem(
              "studentSchoolCode"
            );

            localStorage.removeItem(
              "studentClassCode"
            );

            navigate("/student-login");
          }}
        >
          🚪 Logout
        </button>

      </div>

      {/* Main Content */}
      <div className="dashboard-content">

        {/* Profile */}
        <div className="profile-card">

          <img
            src="https://i.pravatar.cc/150?img=5"
            alt="Student"
            className="profile-img"
          />

          <h2>
            Welcome Back 👋
          </h2>

          <p>{studentEmail}</p>

          <p>
            School Code:
            {" "}
            {studentSchool}
          </p>

          <p>
            Class Code:
            {" "}
            {studentClass}
          </p>

        </div>

        {/* Stats */}
        <div className="stats-grid">

          <div className="stat-box">
            <h3>
              {homeworks.length}
            </h3>

            <p>
              Total Homework
            </p>
          </div>

          <div className="stat-box">
            <h3>
              {pending.length}
            </h3>

            <p>
              Pending
            </p>
          </div>

          <div className="stat-box">
            <h3>
              {completed.length}
            </h3>

            <p>
              Completed
            </p>
          </div>

        </div>

        {/* Homework */}
        <div className="recent-section">

          <h2>
            Today's Homework
          </h2>

          {homeworks.length === 0 ? (
            <p className="empty">
              No homework available.
            </p>
          ) : (
            homeworks.map((hw) => (
              <div
                className="recent-card"
                key={hw.id}
              >

                <strong>
                  {hw.subject}
                </strong>

                <p>
                  {hw.className}
                  {" - "}
                  {hw.section}
                </p>

                <p>
                  Date:
                  {" "}
                  {hw.date}
                </p>

                <p>
                  {hw.homework}
                </p>

                {completed.includes(hw.id) ? (
                  <button
                    className="done-btn"
                    disabled
                  >
                    ✅ Completed
                  </button>
                ) : (
                  <button
                    className="complete-btn"
                    onClick={() =>
                      markCompleted(hw.id)
                    }
                  >
                   Submit Homework
                  </button>
                )}

              </div>
            ))
          )}

        </div>

        {/* Notices */}
        <div className="recent-section">

          <h2>
            📢 Announcements
          </h2>

          <div className="recent-card">
            Unit Test starts from Monday.
          </div>

          <div className="recent-card">
            Science Exhibition next week.
          </div>

        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;