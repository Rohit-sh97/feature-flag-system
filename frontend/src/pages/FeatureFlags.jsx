import { Link } from 'react-router-dom';

function FeatureFlags() {
  return (
    <div className="page-container">
      <div className="page-card">
        <h1>Feature Flags</h1>
        <p>View and manage your feature flags here.</p>
        <div className="feature-grid">
          <div className="feature-item">
            <h2>Dark Mode</h2>
            <p>Enabled for selected organizations.</p>
          </div>
          <div className="feature-item">
            <h2>New Dashboard</h2>
            <p>Rolling out to beta users.</p>
          </div>
        </div>
        <div className="page-actions">
          <Link to="/organizations">Organizations</Link>
          <Link to="/user-check">User Check</Link>
          <Link to="/superadmin/login">Logout</Link>
        </div>
      </div>
    </div>
  );
}

export default FeatureFlags;
