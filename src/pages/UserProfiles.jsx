
import UserProfile from "../components/UserProfile";

function UserProfiles() {

  const users = [
    {
      id: 1,
      name: "Arun Kumar",
      role: "Principal",
      status: "Available"
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Mathematics Teacher",
      status: "Busy"
    },
    {
      id: 3,
      name: "Rahul Kumar",
      role: "Science Teacher",
      status: "Offline"
    },
    {
      id: 4,
      name: "Divya Rani",
      role: "Computer Teacher",
      status: "Available"
    },
    {
      id: 5,
      name: "Vijay Anand",
      role: "Accountant",
      status: "Busy"
    }
  ];

  return (
    <div className="user-profiles">
      <h2>User Availability Dashboard</h2>

      <div className="user-profile-list">
        {users.map((user) => (
          <UserProfile
            key={user.id}
            name={user.name}
            role={user.role}
            status={user.status}
          />
        ))}
      </div>
    </div>
  );
}

export default UserProfiles;
