
import StudentInfo from "../components/StudentInfo";
import TeacherInfo from "../components/TeacherInfo";
import DepartmentInfo from "../components/DepartmentInfo";

function ParentDashboard() {
  return (
    <div className="parent-dashboard">

      <h1>School Dashboard</h1>

      <div className="dashboard-cards">

        <StudentInfo
          name="Student One"
          className="10th Standard"
          attendance={95}
        />

        <TeacherInfo
          name="Teacher One"
          subject="Mathematics"
          experience={8}
        />

        <DepartmentInfo
          department="Computer Science"
          students={120}
        />

      </div>

    </div>
  );
}

export default ParentDashboard;
