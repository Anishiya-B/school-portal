import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import TeacherLogin from "./pages/TeacherLogin";
import TeacherDashboard from "./pages/TeacherDashboard";
import HomeworkUpload from "./pages/HomeworkUpload";
import StudentLogin from "./pages/StudentLogin";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherHomeworkHistory from "./pages/TeacherHomeworkHistory";
import ClassSystem from "./pages/ClassSystem";
import TeacherProfile from "./pages/TeacherProfile";
import Settings from "./pages/Settings";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import CreateSchool from "./pages/CreateSchool";
import SubmitHomework from "./pages/SubmitHomework";
import ViewSubmissions from "./pages/ViewSubmissions";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
  path="/"
  element={<Welcome />}
/>

        <Route
          path="/teacher-login"
          element={<TeacherLogin />}
        />

        <Route
  path="/teacher-dashboard"
  element={<TeacherDashboard />}
/>

<Route
  path="/homework-upload"
  element={<HomeworkUpload />}
/>

<Route
  path="/student-login"
  element={<StudentLogin />}
/>

<Route
  path="/student-dashboard"
  element={<StudentDashboard />}
/>

<Route
  path="/homework-history"
  element={<TeacherHomeworkHistory />}
/>

<Route
  path="/class-system"
  element={<ClassSystem />}
/>

<Route
  path="/teacher-profile"
  element={<TeacherProfile />}
/>

<Route
  path="/settings"
  element={<Settings />}
/>

<Route
  path="/admin-login"
  element={<AdminLogin />}
/>

<Route
  path="/create-school"
  element={<CreateSchool />}
/>

<Route
  path="/admin-dashboard"
  element={<AdminDashboard />}
/>

<Route
  path="/submit-homework/:id"
  element={<SubmitHomework />}
/>

<Route
  path="/view-submissions"
  element={<ViewSubmissions />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;