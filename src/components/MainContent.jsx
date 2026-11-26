
import StudentProfile from "../pages/StudentProfile";

function MainContent({ activePage }) {
  return (
    <main className="main-content">
      {activePage === "Dashboard" && (
        <>
          <h2>Dashboard</h2>
          <p>Welcome to your React Learning Dashboard!</p>

          <div className="task-container">
            <div className="task-card">
              <h3>13</h3>
              <p>React Practice Tasks</p>
            </div>

            <div className="task-card">
              <h3>11</h3>
              <p>Reusable Components</p>
            </div>

            <div className="task-card">
              <h3>10</h3>
              <p>Practice Pages</p>
            </div>
          </div>
        </>
      )}

      {activePage === "Student Profile" && <StudentProfile />}

      {activePage !== "Dashboard" &&
        activePage !== "Student Profile" && (
          <>
            <h2>{activePage}</h2>
            <p>This section is ready for development.</p>
          </>
        )}
    </main>
  );
}

export default MainContent;
