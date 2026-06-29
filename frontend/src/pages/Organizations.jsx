import { Link } from 'react-router-dom';

const organizations = [
  {
    id: 1,
    name: 'Northwind Labs',
    description: 'Core platform and experiment management',
    status: 'Active',
    members: 24,
    flags: 12
  },
  {
    id: 2,
    name: 'BrightPath',
    description: 'Customer onboarding and growth tools',
    status: 'Paused',
    members: 9,
    flags: 5
  },
  {
    id: 3,
    name: 'Atlas Commerce',
    description: 'Commerce rollout and decisioning',
    status: 'Review',
    members: 16,
    flags: 8
  }
];

function Organizations() {
  const totalMembers = organizations.reduce((sum, org) => sum + org.members, 0);
  const totalFlags = organizations.reduce((sum, org) => sum + org.flags, 0);

  return (
    <div className="page-container">
      <div className="page-shell">
        <header className="page-header">
          <div>
            <p className="eyebrow">Workspace overview</p>
            <h1>Organizations</h1>
            <p className="page-subtitle">
              Track your teams, rollout health, and feature coverage in one polished view.
            </p>
          </div>
          <div className="header-actions">
            <Link to="/feature-flags" className="nav-link nav-link-primary">Feature Flags</Link>
            <Link to="/user-check" className="nav-link">User Check</Link>
            <Link to="/superadmin/login" className="nav-link nav-link-ghost">Logout</Link>
          </div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <p className="stat-label">Organizations</p>
            <h2>{organizations.length}</h2>
          </div>
          <div className="stat-card">
            <p className="stat-label">Total members</p>
            <h2>{totalMembers}</h2>
          </div>
          <div className="stat-card">
            <p className="stat-label">Active flags</p>
            <h2>{totalFlags}</h2>
          </div>
        </section>

        <section className="org-section">
          <div className="section-title">
            <h2>Active organizations</h2>
            <span>{organizations.length} connected</span>
          </div>

          <div className="org-list">
            {organizations.map((org) => (
              <article className="org-card" key={org.id}>
                <div className="org-card-top">
                  <div>
                    <h3>{org.name}</h3>
                    <p>{org.description}</p>
                  </div>
                  <span className={`status-badge ${org.status.toLowerCase()}`}>{org.status}</span>
                </div>

                <div className="org-meta">
                  <div>
                    <strong>{org.members}</strong>
                    <span>Members</span>
                  </div>
                  <div>
                    <strong>{org.flags}</strong>
                    <span>Flags</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Organizations;
