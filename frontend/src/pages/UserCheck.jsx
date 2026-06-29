import { Link } from 'react-router-dom';

function UserCheck() {
  return (
    <div className="page-container">
      <div className="page-card">
        <h1>User Check</h1>
        <p>Confirm user status and access permissions.</p>
        <div className="user-check-box">
          <p><strong>User:</strong> jane.doe@example.com</p>
          <p><strong>Status:</strong> Active</p>
          <p><strong>Role:</strong> Organization Admin</p>
        </div>
        <div className="page-actions">
          <Link to="/organizations">Organizations</Link>
          <Link to="/feature-flags">Feature Flags</Link>
          <Link to="/superadmin/login">Logout</Link>
        </div>
      </div>
    </div>
  );
}

export default UserCheck;
