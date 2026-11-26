
import employees from "../data/employees";

function EmployeeListing() {
  return (
    <div className="employee-page">
      <h1>Our School Employees</h1>

      <div className="employee-list">
        {employees.map((employee) => (
          <div className="employee-card" key={employee.id}>
            <h2>{employee.name}</h2>
            <p>Role: {employee.role}</p>
            <p>Department: {employee.department}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeListing;

