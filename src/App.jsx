
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// Website Pages
import Home from "./pages/Home";
import EmployeeListing from "./pages/EmployeeListing";
import SchoolProducts from "./pages/SchoolProducts";

import StudentLoginPage from "./pages/StudentLoginPage";
import TeacherLogin from "./pages/TeacherLogin";
import TeacherDashboard from "./pages/TeacherDashboard";

import OwnerLogin from "./pages/OwnerLogin";
import OwnerDashboard from "./pages/OwnerDashboard";

import ComponentPractice from "./pages/ComponentPractice";
import ParentDashboard from "./pages/ParentDashboard";
import ReactTopics from "./pages/ReactTopics";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* EMPLOYEE LISTING */}
        <Route
          path="/employees"
          element={<EmployeeListing />}
        />

        {/* SCHOOL PRODUCTS */}
        <Route
          path="/school-products"
          element={<SchoolProducts />}
        />

        {/* OWNER LOGIN */}
        <Route
          path="/owner-login"
          element={<OwnerLogin />}
        />

        {/* OWNER DASHBOARD */}
        <Route
          path="/owner-dashboard"
          element={<OwnerDashboard />}
        />

        {/* STUDENT LOGIN */}
        <Route
          path="/student-login"
          element={<StudentLoginPage />}
        />

        {/* TEACHER LOGIN */}
        <Route
          path="/teacher-login"
          element={<TeacherLogin />}
        />

        {/* TEACHER DASHBOARD */}
        <Route
          path="/teacher-dashboard"
          element={<TeacherDashboard />}
        />

        {/* COMPONENT PRACTICE */}
        <Route
          path="/component-practice"
          element={<ComponentPractice />}
        />

        {/* PARENT DASHBOARD */}
        <Route
          path="/parent-dashboard"
          element={<ParentDashboard />}
        />

        {/* REACT TOPICS */}
        <Route
          path="/react-topics"
          element={<ReactTopics />}
        />

        {/* MENU */}
        <Route
          path="/menu"
          element={<Home />}
        />

        {/* 404 PAGE */}
        <Route
          path="*"
          element={
            <div style={{
              textAlign: "center",
              padding: "80px 20px"
            }}>
              <h1>404 - Page Not Found</h1>

              <p>
                The page you are looking for does not exist.
              </p>

              <a
                href="/"
                style={{ color: "#166534" }}
              >
                Back to Home
              </a>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
