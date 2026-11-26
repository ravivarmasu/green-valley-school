
function DashboardHeader() {
  return (
    <header className="org-header">
      <h2>Green Valley School</h2>
      <p>Organization Dashboard</p>
    </header>
  );
}

function DashboardSidebar() {
  return (
    <aside className="org-sidebar">
      <h3>Dashboard Menu</h3>
      <ul>
        <li>Dashboard</li>
        <li>Employees</li>
        <li>Students</li>
        <li>Departments</li>
        <li>Reports</li>
      </ul>
    </aside>
  );
}

function StatisticsCards() {
  return (
    <div className="org-statistics">
      <div className="org-stat-card">
        <h3>1,250</h3>
        <p>Total Students</p>
      </div>

      <div className="org-stat-card">
        <h3>85</h3>
        <p>Total Teachers</p>
      </div>

      <div className="org-stat-card">
        <h3>25</h3>
        <p>Total Departments</p>
      </div>
    </div>
  );
}

function EmployeeList() {
  const employees = [
    "Arun Kumar - Principal",
    "Priya Sharma - Mathematics Teacher",
    "Rahul Kumar - Science Teacher",
    "Divya Rani - Computer Teacher"
  ];

  return (
    <div className="org-employee-list">
      <h3>Employee List</h3>

      {employees.map((employee, index) => (
        <p key={index}>👤 {employee}</p>
      ))}
    </div>
  );
}

function DashboardFooter() {
  return (
    <footer className="org-footer">
      <p>© 2026 Green Valley School</p>
    </footer>
  );
}

function OrganizationDashboard() {
  return (
    <div className="organization-dashboard">
      <DashboardHeader />

      <div className="org-body">
        <DashboardSidebar />

        <main className="org-main">
          <h2>Dashboard Overview</h2>

          <StatisticsCards />

          <EmployeeList />
        </main>
      </div>

      <DashboardFooter />
    </div>
  );
}

export default OrganizationDashboard;
