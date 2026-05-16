import { Link, useNavigate } from 'react-router-dom';
import './Pages.css';

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="center-page">
      <div className="auth-wrap">
        <div className="auth-card-beautiful">
          <header className="auth-header">
            <h2>Get Started</h2>
            <p className="auth-subtitle">Create your ExamPro student account</p>
          </header>
          
          <form onSubmit={handleRegister} className="auth-form">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="input-field" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" className="input-field" placeholder="name@example.com" required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" className="input-field" placeholder="••••••••" required />
            </div>
            <button type="submit" className="btn btn-primary full-btn">Create Account</button>
          </form>
          
          <p className="auth-footer">
            Already have an account? <Link to="/login">Sign in instead</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
