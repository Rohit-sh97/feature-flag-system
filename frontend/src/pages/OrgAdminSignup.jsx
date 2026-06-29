import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { createOrganization, signupOrgAdmin } from '../services/api';

function OrgAdminSignup() {
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!orgName || !email || !password) return setError('All fields are required');

    setLoading(true);
    try {
      const orgRes = await createOrganization({ name: orgName, description: '' });
      const organizationId = orgRes?.organization?._id || orgRes?.organization?.id;

      if (!orgRes?.success || !organizationId) {
        setError(orgRes?.message || 'Organization creation failed');
        return;
      }

      const signupRes = await signupOrgAdmin({
        name: orgName,
        email,
        password,
        organizationId
      });

      if (signupRes?.success) {
        navigate('/org/login');
      } else {
        setError(signupRes?.message || 'Signup failed');
      }
    } catch (err) {
      setError(err.message || 'Signup error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Organization Signup</h1>
        {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label>Organization Name</label>
            <input value={orgName} onChange={(e) => setOrgName(e.target.value)} type="text" placeholder="Enter organization name" />
          </div>
          <div className="login-field">
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" />
          </div>
          <div className="login-field">
            <label>Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Choose a password" />
          </div>
          <button className="login-button" disabled={loading} type="submit">{loading ? 'Signing...' : 'Sign Up'}</button>
        </form>
        <div className="login-footer">
          <Link to="/org/login">Back to Org Login</Link>
          <Link to="/superadmin/login">Super Admin Login</Link>
        </div>
      </div>
    </div>
  );
}

export default OrgAdminSignup;
