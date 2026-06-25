import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TeacherProfile() {
  const navigate = useNavigate();

  const schoolDetails = JSON.parse(
    localStorage.getItem("schoolDetails")
  ) || {};

  const [name, setName] = useState(
    localStorage.getItem("teacherName") || ""
  );

  const [email] = useState(
    localStorage.getItem("teacherEmail") || ""
  );

  const [photo] = useState(
    localStorage.getItem("teacherPhoto") || ""
  );

  const [phone, setPhone] = useState(
    localStorage.getItem("teacherPhone") || ""
  );

  const [department, setDepartment] = useState(
    localStorage.getItem("teacherDepartment") || ""
  );

  const handleSave = () => {
    localStorage.setItem("teacherName", name);
    localStorage.setItem("teacherPhone", phone);
    localStorage.setItem(
      "teacherDepartment",
      department
    );

    alert("Profile Updated Successfully ✅");
  };

  const handleLogout = () => {
    localStorage.removeItem("teacherEmail");
    localStorage.removeItem("teacherName");
    localStorage.removeItem("teacherPhoto");

    navigate("/");
  };

  return (
    <div className="profile-container">

      <div className="profile-page-card">

        <h1>Teacher Profile</h1>

        {photo && (
          <img
            src={photo}
            alt="Profile"
            className="profile-page-img"
          />
        )}

        <label>Name</label>

        <input
          type="text"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <label>Email</label>

        <input
          type="email"
          value={email}
          disabled
        />

        <label>School Name</label>

        <input
          type="text"
          value={
            schoolDetails.schoolName || ""
          }
          disabled
        />

        <label>School Address</label>

        <textarea
          rows="3"
          value={
            schoolDetails.address || ""
          }
          disabled
        />

        <label>Pincode</label>

        <input
          type="text"
          value={
            schoolDetails.pincode || ""
          }
          disabled
        />

        <label>Phone Number</label>

        <input
          type="text"
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value)
          }
        />

        <label>Department</label>

        <input
          type="text"
          value={department}
          onChange={(e) =>
            setDepartment(
              e.target.value
            )
          }
        />

        <button
          className="save-profile-btn"
          onClick={handleSave}
        >
          Save Changes
        </button>

        <button
          className="logout-profile-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default TeacherProfile;