import { useState } from "react";

function ClassSystem() {
  const [className, setClassName] = useState("");
  const [subject, setSubject] = useState("");

  const classes =
    JSON.parse(localStorage.getItem("classes")) || [];

  const generateCode = () => {
    return (
      subject.slice(0, 3).toUpperCase() +
      className.toUpperCase() +
      Math.floor(100 + Math.random() * 900)
    );
  };

  const createClass = () => {
    if (!className || !subject) {
      alert("Fill all fields");
      return;
    }

    const schoolCode =
      localStorage.getItem(
        "teacherSchoolCode"
      );

    const classCode = generateCode();

    const newClass = {
      className,
      subject,
      classCode,
      schoolCode,
    };

    const updated = [
      ...classes,
      newClass,
    ];

    localStorage.setItem(
      "classes",
      JSON.stringify(updated)
    );

    alert(
      `Class Created!\nJoin Code: ${classCode}`
    );

    setClassName("");
    setSubject("");
  };

  return (
    <div className="teacher-container">
      <div className="teacher-card">

        <h1>🏫 Create Class</h1>

        <input
          type="text"
          placeholder="Class Name (10A)"
          value={className}
          onChange={(e) =>
            setClassName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value)
          }
        />

        <button onClick={createClass}>
          Generate Join Code
        </button>

        <hr />

        <h3>Your Classes</h3>

        {classes
          .filter(
            (cls) =>
              cls.schoolCode ===
              localStorage.getItem(
                "teacherSchoolCode"
              )
          )
          .map((cls, index) => (
            <div
              key={index}
              className="recent-card"
            >
              <strong>
                {cls.className}
              </strong>

              <p>
                {cls.subject}
              </p>

              <p>
                Join Code:
                {" "}
                {cls.classCode}
              </p>
            </div>
          ))}

      </div>
    </div>
  );
}

export default ClassSystem;