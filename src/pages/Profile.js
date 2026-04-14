import React from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/"); 
  };

  return (
    <div className="profile-page">
      <h1>Profile</h1>

      {user ? (
        <div>
          <p><strong>Name:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>

          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <p>You are logged out.</p>

          <button onClick={() => navigate("/")}>
            Go to Register
          </button>
        </div>
      )}
    </div>
  );
}

export default Profile;