import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function SubmitHomework() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [answer, setAnswer] = useState("");

  const handleSubmit = () => {
    if (!answer) {
      alert("Enter your answer");
      return;
    }

    const submissions =
      JSON.parse(
        localStorage.getItem("submissions")
      ) || [];

    submissions.push({
      submissionId: Date.now(),
      homeworkId: Number(id),
      studentEmail:
        localStorage.getItem("studentEmail"),
      answer,
      submittedAt:
        new Date().toLocaleString(),
      marks: "",
      feedback: "",
    });

    localStorage.setItem(
      "submissions",
      JSON.stringify(submissions)
    );

    alert("Homework Submitted ✅");

    navigate("/student-dashboard");
  };

  return (
    <div className="teacher-container">
      <div className="teacher-card">

        <h1>📥 Submit Homework</h1>

        <textarea
          rows="8"
          placeholder="Type your answer..."
          value={answer}
          onChange={(e) =>
            setAnswer(e.target.value)
          }
        />

        <button
          className="login-btn"
          onClick={handleSubmit}
        >
          Submit
        </button>

      </div>
    </div>
  );
}

export default SubmitHomework;