import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function UserProfile() {
  const { user, login, logout } = useContext(UserContext);

  return (
    <div className="card">
      <div className="card-header">
        <div className="icon">👤</div>

        <div>
          <p className="label">GLOBAL USER STATE</p>
          <h2>User Profile</h2>
        </div>
      </div>

      {user.isLoggedIn ? (
        <div className="user-content">
          <div className="avatar">
            {user.name.charAt(0)}
          </div>

          <div className="user-info">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <span className="online">● Online</span>
          </div>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      ) : (
        <div className="login-area">
          <div>
            <h3>Belum Login</h3>
            <p>Silakan login untuk melihat profil.</p>
          </div>

          <button className="login-btn" onClick={login}>
            Login
          </button>
        </div>
      )}
    </div>
  );
}

export default UserProfile;