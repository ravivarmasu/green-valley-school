
function UserProfile({ name, role, status }) {

  return (
    <div className="user-profile-card">

      <h3>{name}</h3>

      <p>Role: {role}</p>

      {status === "Available" && (
        <p className="available">🟢 User is Available</p>
      )}

      {status === "Busy" && (
        <p className="busy">🔴 User is Busy</p>
      )}

      {status === "Offline" && (
        <p className="offline">⚫ User is Offline</p>
      )}

    </div>
  );
}

export default UserProfile;
