import { Link } from 'react-router-dom';
import './Pages.css';

const Home = () => {
  return (
    <div className="container page-content">
      <div className="hero-section">
        <h1>Master Your<br />Exams Online.</h1>
        <p>Experience the next generation of online assessments. Secure, reliable, and designed for your success.</p>
        <div className="hero-btns">
          <Link to="/register" className="btn btn-primary">Create Account</Link>
          <Link to="/login" className="btn btn-secondary">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
