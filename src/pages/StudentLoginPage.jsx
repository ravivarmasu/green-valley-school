
import StudentLogin from "./StudentLogin";

function StudentLoginPage() {
  return (
    <div className="login-page">
      <a href="/" className="back-home-btn">
        ← Back to Home
      </a>

      <StudentLogin />
    </div>
  );
}

export default StudentLoginPage;
