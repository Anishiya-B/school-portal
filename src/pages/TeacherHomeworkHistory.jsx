import { useEffect, useState } from "react";

function TeacherHomeworkHistory() {
  const [homeworks, setHomeworks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedText, setEditedText] = useState("");

  useEffect(() => {
    loadHomeworks();
  }, []);

  const loadHomeworks = () => {
    const data =
      JSON.parse(localStorage.getItem("homeworks")) || [];

    setHomeworks(data);
  };

  const deleteHomework = (id) => {
    const updated = homeworks.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      "homeworks",
      JSON.stringify(updated)
    );

    setHomeworks(updated);
  };

  const startEdit = (id, currentText) => {
    setEditingId(id);
    setEditedText(currentText);
  };

  const saveEdit = (id) => {
    const updated = homeworks.map((item) =>
      item.id === id
        ? { ...item, homework: editedText }
        : item
    );

    localStorage.setItem(
      "homeworks",
      JSON.stringify(updated)
    );

    setHomeworks(updated);

    setEditingId(null);
    setEditedText("");
  };

  return (
    <div className="history-container">
      <div className="history-card">

        <h1>Homework History</h1>

        {homeworks.length === 0 ? (
          <p>No Homework Uploaded Yet</p>
        ) : (
          homeworks.map((hw) => (
            <div
              key={hw.id}
              className="history-item"
            >
              <h3>
                {hw.subject}
              </h3>

              <p>
                Class {hw.className} -
                Section {hw.section}
              </p>

              <p>
                Date: {hw.date}
              </p>

              {editingId === hw.id ? (
                <>
                  <textarea
                    rows="4"
                    value={editedText}
                    onChange={(e) =>
                      setEditedText(
                        e.target.value
                      )
                    }
                  />

                  <button
                    className="save-btn"
                    onClick={() =>
                      saveEdit(hw.id)
                    }
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <p className="hw-text">
                    {hw.homework}
                  </p>

                  <div className="action-buttons">

                    <button
                      className="edit-btn"
                      onClick={() =>
                        startEdit(
                          hw.id,
                          hw.homework
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteHomework(
                          hw.id
                        )
                      }
                    >
                      Delete
                    </button>

                  </div>
                </>
              )}
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default TeacherHomeworkHistory;