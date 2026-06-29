import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { loginUser } from '../services/api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) return setError('Email and password required');
    try {
      const res = await loginUser({ email, password });
      if (res?.success && res.token) {
        localStorage.setItem('ff_token', res.token);
        navigate('/feature-flags');
      } else {
        setError(res?.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'Login error');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>User Login</h1>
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
          <button className="login-button" type="submit">Login</button>
        </form>
        <div className="login-footer">
          <Link to="/org/login">Org Admin Login</Link>
          <Link to="/superadmin/login">Super Admin Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;