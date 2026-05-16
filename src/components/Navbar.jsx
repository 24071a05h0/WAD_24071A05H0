import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="nav-logo">ExamPro</Link>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
          <NavLink to="/register" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Registration</NavLink>
          <NavLink to="/exam" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Exam</NavLink>
          <NavLink to="/result" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Result</NavLink>
          <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Profile</NavLink>
          <Link to="/login" className="btn btn-primary login-btn">Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
