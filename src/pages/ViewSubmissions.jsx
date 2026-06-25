function ViewSubmissions() {
  const submissions =
    JSON.parse(
      localStorage.getItem("submissions")
    ) || [];

  return (
    <div className="teacher-container">
      <div className="teacher-card">

        <h1>📄 Student Submissions</h1>

        {submissions.length === 0 ? (
          <p>No submissions yet.</p>
        ) : (
          submissions.map((sub) => (
            <div
              key={sub.submissionId}
              className="recent-card"
            >
              <p>
                <strong>Student:</strong>
                {" "}
                {sub.studentEmail}
              </p>

              <p>
                <strong>Answer:</strong>
                {" "}
                {sub.answer}
              </p>

              <p>
                <strong>Submitted:</strong>
                {" "}
                {sub.submittedAt}
              </p>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default ViewSubmissions;