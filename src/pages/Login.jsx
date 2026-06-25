import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [schoolName, setSchoolName] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");

  const navigate = useNavigate();

  const handleNext = () => {
    if (!schoolName || !address || !pincode) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem(
      "schoolDetails",
      JSON.stringify({
        schoolName,
        address,
        pincode,
      })
    );

    navigate("/role");
  };

  return (
    <div className="container">
      {/* Background Shapes */}
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>

      {/* Left Section */}
      <div className="left-panel">
        <h1>School Homework Portal</h1>

        <p>
          Manage homework, assignments, classes and student
          activities in one smart platform.
        </p>
      </div>

      {/* Form Card */}
      <div className="card">
        <h2>School Information</h2>

        <p className="sub">
          Enter your school details to continue
        </p>

        <label>School Name</label>

        <input
          type="text"
          placeholder="Enter School Name"
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)}
        />

        <label>School Address</label>

        <textarea
          rows="4"
          placeholder="Enter School Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <label>Pincode</label>

        <input
          type="number"
          placeholder="Enter Pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
        />

        <button onClick={handleNext}>
          Continue
        </button>
      </div>
    </div>
  );
}

export default Login;