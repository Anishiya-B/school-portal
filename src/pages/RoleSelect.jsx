import { useNavigate } from "react-router-dom";

function RoleSelect() {
  const navigate = useNavigate();

  return (
    <div className="role-container">

      <div className="role-header">
        <h1>Choose Your Role</h1>

        <p>
          Select how you want to continue
        </p>
      </div>

      <div className="role-cards">

        <div
          className="role-card"
          onClick={() => navigate("/teacher-login")}
        >
          <div className="icon">
            👨‍🏫
          </div>

          <h2>Teacher</h2>

          <p>
            Manage homework and classes.
          </p>

          <button>
            Continue as Teacher
          </button>
        </div>

        <div
  className="role-card"
 onClick={() =>
  navigate("/student-login")
}
>
          <div className="icon">
            👨‍🎓
          </div>

          <h2>Student</h2>

          <p>
            View homework and updates.
          </p>

          <button>
            Continue as Student
          </button>
        </div>

      </div>

    </div>
  );
}

export default RoleSelect;