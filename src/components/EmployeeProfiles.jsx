
import EmployeeCard from "../components/EmployeeCard";

function EmployeeProfiles() {
  const employees = [
    {
      id: 1,
      name: "Arun Kumar",
      subject: "Mathematics",
      qualification: "M.Sc., B.Ed.",
      image: "https://i.pravatar.cc/150?img=12"
    },
    {
      id: 2,
      name: "Priya Sharma",
      subject: "Science",
      qualification: "M.Sc., B.Ed.",
      image: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 3,
      name: "Rahul Kumar",
      subject: "English",
      qualification: "M.A., B.Ed.",
      image: "https://i.pravatar.cc/150?img=13"
    },
    {
      id: 4,
      name: "Divya Rani",
      subject: "Computer Science",
      qualification: "MCA, B.Ed.",
      image: "https://i.pravatar.cc/150?img=44"
    },
    {
      id: 5,
      name: "Vijay Anand",
      subject: "Social Science",
      qualification: "M.A., B.Ed.",
      image: "https://i.pravatar.cc/150?img=14"
    }
  ];

  return (
    <div className="employee-profiles">
      <h2>Our Teaching Faculty</h2>

      <div className="employee-profile-list">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
            subject={employee.subject}
            qualification={employee.qualification}
            image={employee.image}
          />
        ))}
      </div>
    </div>
  );
}

export default EmployeeProfiles;
