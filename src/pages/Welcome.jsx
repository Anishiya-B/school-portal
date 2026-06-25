import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">

      <motion.div
        className="welcome-left"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="brand">
          <span className="brand-logo">⬢</span>
          <span>EduPortal</span>
        </div>

        <h1>
          Smart Learning
          <br />
          Workspace
        </h1>

        <p>
          Manage homework, assignments and classrooms
          in one secure platform built for modern schools.
        </p>

        <small>
          Built for modern schools
        </small>
      </motion.div>

      <motion.div
        className="welcome-right"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >

<div
  className="neo-card"
  onClick={() =>
    navigate("/admin-login")
  }
>
  <div>
    <h2>👑 Admin</h2>

    <p>
      Manage EduPortal.
    </p>
  </div>

  <span>→</span>
</div>

        <div
          className="neo-card"
          onClick={() => navigate("/teacher-login")}
        >
          <div>
            <h2>👨‍🏫 Teacher</h2>

            <p>
              Manage classes and upload homework.
            </p>
          </div>

          <span>→</span>
        </div>

        <div
          className="neo-card"
          onClick={() => navigate("/student-login")}
        >
          <div>
            <h2>👨‍🎓 Student</h2>

            <p>
              View homework and learning updates.
            </p>
          </div>

          <span>→</span>
        </div>

      </motion.div>

    </div>
  );
}

export default Welcome;