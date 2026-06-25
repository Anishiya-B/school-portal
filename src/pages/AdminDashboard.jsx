import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AdminDashboard() {
  const navigate = useNavigate();

  const homeworks =
    JSON.parse(localStorage.getItem("homeworks")) || [];

  const notices =
    JSON.parse(localStorage.getItem("notices")) || [];

  // School States
  const [schoolName, setSchoolName] = useState("");
  const [schoolCode, setSchoolCode] = useState("");

  const [schools, setSchools] = useState(
    JSON.parse(localStorage.getItem("schools")) || []
  );

  // School Admin States
  const [adminSchoolCode, setAdminSchoolCode] =
    useState("");

  const [adminEmail, setAdminEmail] =
    useState("");

  const [adminPassword, setAdminPassword] =
    useState("");

  const [schoolAdmins, setSchoolAdmins] =
    useState(
      JSON.parse(
        localStorage.getItem("schoolAdmins")
      ) || []
    );

  // Create School
  const createSchool = () => {
    if (!schoolName || !schoolCode) {
      alert("Please fill all fields.");
      return;
    }

    const exists = schools.find(
      (school) =>
        school.schoolCode.toUpperCase() ===
        schoolCode.toUpperCase()
    );

    if (exists) {
      alert("School Code already exists!");
      return;
    }

    const newSchool = {
      id: Date.now(),
      schoolName,
      schoolCode: schoolCode.toUpperCase(),
    };

    const updatedSchools = [
      ...schools,
      newSchool,
    ];

    setSchools(updatedSchools);

    localStorage.setItem(
      "schools",
      JSON.stringify(updatedSchools)
    );

    alert("School Created Successfully ✅");

    setSchoolName("");
    setSchoolCode("");
  };

  // Delete School
  const deleteSchool = (id) => {
    const updatedSchools =
      schools.filter(
        (school) => school.id !== id
      );

    setSchools(updatedSchools);

    localStorage.setItem(
      "schools",
      JSON.stringify(updatedSchools)
    );
  };

  // Create School Admin
  const createSchoolAdmin = () => {
    if (
      !adminSchoolCode ||
      !adminEmail ||
      !adminPassword
    ) {
      alert("Fill all fields");
      return;
    }

    const schoolExists = schools.find(
      (school) =>
        school.schoolCode ===
        adminSchoolCode.toUpperCase()
    );

    if (!schoolExists) {
      alert("School Code does not exist!");
      return;
    }

    const adminExists =
      schoolAdmins.find(
        (admin) =>
          admin.email.toLowerCase() ===
          adminEmail.toLowerCase()
      );

    if (adminExists) {
      alert(
        "Admin Email already exists!"
      );
      return;
    }

    const newAdmin = {
      id: Date.now(),
      schoolCode:
        adminSchoolCode.toUpperCase(),
      email: adminEmail,
      password: adminPassword,
    };

    const updatedAdmins = [
      ...schoolAdmins,
      newAdmin,
    ];

    setSchoolAdmins(updatedAdmins);

    localStorage.setItem(
      "schoolAdmins",
      JSON.stringify(updatedAdmins)
    );

    alert(
      "School Admin Created Successfully ✅"
    );

    setAdminSchoolCode("");
    setAdminEmail("");
    setAdminPassword("");
  };

  // Delete School Admin
  const deleteSchoolAdmin = (id) => {
    const updated =
      schoolAdmins.filter(
        (admin) => admin.id !== id
      );

    setSchoolAdmins(updated);

    localStorage.setItem(
      "schoolAdmins",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="teacher-layout">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>👑 Super Admin</h2>

        <button>
          📊 Dashboard
        </button>

        <button>
          🏫 Schools
        </button>

        <button>
          👤 School Admins
        </button>

        <button>
          📢 Notices
        </button>

        <button
          className="logout-btn"
          onClick={() => navigate("/")}
        >
          🚪 Logout
        </button>

      </div>

      {/* Main Content */}
      <div className="dashboard-content">

        {/* Welcome */}
        <div className="profile-card">

          <h2>
            Welcome Super Admin 👋
          </h2>

          <p>
            EduPortal Control Center
          </p>

        </div>

        {/* Analytics */}
        <div className="stats-grid">

          <div className="stat-box">
            <h3>
              {schools.length}
            </h3>

            <p>
              Schools
            </p>
          </div>

          <div className="stat-box">
            <h3>
              {schoolAdmins.length}
            </h3>

            <p>
              School Admins
            </p>
          </div>

          <div className="stat-box">
            <h3>
              {homeworks.length}
            </h3>

            <p>
              Homework
            </p>
          </div>

        </div>

        {/* School Management */}
        <div className="recent-section">

          <h2>
            🏫 School Management
          </h2>

          <input
            type="text"
            placeholder="School Name"
            value={schoolName}
            onChange={(e) =>
              setSchoolName(e.target.value)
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

          <button
            className="upload-btn"
            onClick={createSchool}
          >
            Create School
          </button>

        </div>

        {/* Registered Schools */}
        <div className="recent-section">

          <h2>
            📋 Registered Schools
          </h2>

          {schools.length === 0 ? (
            <p>
              No schools created yet.
            </p>
          ) : (
            schools.map((school) => (
              <div
                className="recent-card"
                key={school.id}
              >

                <strong>
                  {school.schoolName}
                </strong>

                <p>
                  School Code:
                  {" "}
                  {school.schoolCode}
                </p>

                <button
                  className="logout-btn"
                  onClick={() =>
                    deleteSchool(
                      school.id
                    )
                  }
                >
                  Delete
                </button>

              </div>
            ))
          )}

        </div>

        {/* School Admin Management */}
        <div className="recent-section">

          <h2>
            👤 School Admin Management
          </h2>

          <input
            type="text"
            placeholder="School Code"
            value={adminSchoolCode}
            onChange={(e) =>
              setAdminSchoolCode(
                e.target.value
              )
            }
          />

          <input
            type="email"
            placeholder="Admin Email"
            value={adminEmail}
            onChange={(e) =>
              setAdminEmail(
                e.target.value
              )
            }
          />

          <input
            type="password"
            placeholder="Admin Password"
            value={adminPassword}
            onChange={(e) =>
              setAdminPassword(
                e.target.value
              )
            }
          />

          <button
            className="upload-btn"
            onClick={
              createSchoolAdmin
            }
          >
            Create School Admin
          </button>

        </div>

        {/* School Admin List */}
        <div className="recent-section">

          <h2>
            📋 School Admins
          </h2>

          {schoolAdmins.length === 0 ? (
            <p>
              No school admins yet.
            </p>
          ) : (
            schoolAdmins.map((admin) => (
              <div
                className="recent-card"
                key={admin.id}
              >

                <strong>
                  {admin.email}
                </strong>

                <p>
                  School Code:
                  {" "}
                  {admin.schoolCode}
                </p>

                <button
                  className="logout-btn"
                  onClick={() =>
                    deleteSchoolAdmin(
                      admin.id
                    )
                  }
                >
                  Delete
                </button>

              </div>
            ))
          )}

        </div>

        {/* Notices */}
        <div className="recent-section">

          <h2>
            📢 School Notices
          </h2>

          {notices.length === 0 ? (
            <p>
              No notices available.
            </p>
          ) : (
            notices.map(
              (notice, index) => (
                <div
                  className="recent-card"
                  key={index}
                >
                  {notice}
                </div>
              )
            )
          )}

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;