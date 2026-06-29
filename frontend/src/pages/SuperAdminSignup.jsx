import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { signupSuperAdmin } from '../services/api';

function SuperAdminSignup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) return setError('All fields are required');

    setLoading(true);
    try {
      const res = await signupSuperAdmin({ name, email, password });
      if (res?.success) {
        navigate('/superadmin/login');
      } else {
        setError(res?.message || 'Signup failed');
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
        <h1>Super Admin Signup</h1>
        {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label>Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Enter your name" />
          </div>
          <div className="login-field">
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" />
          </div>
          <div className="login-field">
            <label>Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Choose a password" />
          </div>
          <button className="login-button" disabled={loading} type="submit">{loading ? 'Creating...' : 'Sign Up'}</button>
        </form>
        <div className="login-footer">
          <Link to="/superadmin/login">Back to Super Admin Login</Link>
          <Link to="/org/login">Org Admin Login</Link>
        </div>
      </div>
    </div>
  );
}

export default SuperAdminSignup;
