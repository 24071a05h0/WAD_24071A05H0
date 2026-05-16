import { Link, useNavigate } from 'react-router-dom';
import './Pages.css';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="center-page">
      <div className="auth-wrap">
        <div className="auth-card-beautiful">
          <header className="auth-header">
            <h2>Welcome Back</h2>
            <p className="auth-subtitle">Login to your student account</p>
          </header>
          
          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" className="input-field" placeholder="name@example.com" required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" className="input-field" placeholder="••••••••" required />
            </div>
            <button type="submit" className="btn btn-primary full-btn">Sign In</button>
          </form>
          
          <p className="auth-footer">
            Don't have an account? <Link to="/register">Create one now</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
