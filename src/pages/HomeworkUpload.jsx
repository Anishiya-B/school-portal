import { useState } from "react";

function HomeworkUpload() {
  const [selectedClass, setSelectedClass] = useState("");
  const [date, setDate] = useState("");
  const [homework, setHomework] = useState("");

  const schoolCode =
    localStorage.getItem("teacherSchoolCode");

  const classes =
    JSON.parse(localStorage.getItem("classes")) || [];

  // Only this teacher's school classes
  const schoolClasses = classes.filter(
    (cls) => cls.schoolCode === schoolCode
  );

  const handleUpload = () => {
    if (!selectedClass || !date || !homework) {
      alert("Please fill all fields");
      return;
    }

    const classData = schoolClasses.find(
      (cls) => cls.classCode === selectedClass
    );

    if (!classData) {
      alert("Invalid class selected");
      return;
    }

    const existingHomework =
      JSON.parse(localStorage.getItem("homeworks")) || [];

    const newHomework = {
      id: Date.now(),

      className: classData.className,

      section: classData.section || "",

      subject: classData.subject,

      classCode: classData.classCode,

      schoolCode,

      date,

      homework,
    };

    existingHomework.push(newHomework);

    localStorage.setItem(
      "homeworks",
      JSON.stringify(existingHomework)
    );

    alert("Homework Posted Successfully ✅");

    setSelectedClass("");
    setDate("");
    setHomework("");
  };

  return (
    <div className="upload-container">
      <div className="upload-card">

        <h1>Upload Homework</h1>

        {/* Class Dropdown */}

        <label>Select Class</label>

        <select
          value={selectedClass}
          onChange={(e) =>
            setSelectedClass(e.target.value)
          }
        >
          <option value="">
            Select Class
          </option>

          {schoolClasses.map((cls) => (
            <option
              key={cls.classCode}
              value={cls.classCode}
            >
              {cls.className}
              {" - "}
              {cls.subject}
              {" ("}
              {cls.classCode}
              {")"}
            </option>
          ))}
        </select>

        {/* Show Details */}

        {selectedClass && (
          <div className="info-box">

            {schoolClasses
              .filter(
                (cls) =>
                  cls.classCode === selectedClass
              )
              .map((cls) => (
                <div key={cls.classCode}>

                  <p>
                    <strong>Class:</strong>{" "}
                    {cls.className}
                  </p>

                  <p>
                    <strong>Subject:</strong>{" "}
                    {cls.subject}
                  </p>

                  <p>
                    <strong>Join Code:</strong>{" "}
                    {cls.classCode}
                  </p>

                </div>
              ))}

          </div>
        )}

        <label>Select Date</label>

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
        />

        <label>Type Homework</label>

        <textarea
          rows="6"
          placeholder="Enter Homework Here..."
          value={homework}
          onChange={(e) =>
            setHomework(e.target.value)
          }
        />

        <button
          className="upload-btn"
          onClick={handleUpload}
        >
          Upload Homework
        </button>

        <button
          className="history-btn"
          onClick={() =>
            window.location.href =
              "/homework-history"
          }
        >
          View Homework History
        </button>

      </div>
    </div>
  );
}

export default HomeworkUpload;