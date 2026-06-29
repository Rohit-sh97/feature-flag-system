


import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginSuperAdmin } from '../services/api';

function SuperAdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) return setError('Email and password required');
    setLoading(true);
    try {
      const res = await loginSuperAdmin({ email, password });
      if (res?.success && res.token) {
        localStorage.setItem('ff_token', res.token);
        navigate('/feature-flags');
      } else {
        setError(res?.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'Login error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Super Admin Login</h1>
        {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" />
          </div>
          <div className="login-field">
            <label>Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Enter your password" />
          </div>
          <button className="login-button" disabled={loading} type="submit">{loading ? 'Logging...' : 'Login'}</button>
        </form>
        <div className="login-footer">
          <Link to="/superadmin/signup">Create Super Admin Account</Link>
          <Link to="/org/login">Org Admin Login</Link>
        </div>
      </div>
    </div>
  );
}

export default SuperAdminLogin;