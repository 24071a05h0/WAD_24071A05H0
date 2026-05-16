import { useLocation, Link } from 'react-router-dom';
import './Pages.css';

const Result = () => {
  const location = useLocation();
  const { score, total } = location.state || { score: 0, total: 0 };

  return (
    <div className="container center-page">
      <div className="result-box-premium beautiful-card">
        <h2>Assessment Complete</h2>
        <p className="profile-id-tag">ID: 24071a05h0</p>
        
        <div className="score-hero">
          {Math.round((score / total) * 100)}%
        </div>
        
        <div className="result-status">
          You answered {score} out of {total} questions correctly.
        </div>
        
        <div className="result-actions">
          <Link to="/exam" className="btn btn-secondary">Try Again</Link>
          <Link to="/profile" className="btn btn-primary">Back to Dashboard</Link>
        </div>
      </div>
    </div>
  );
};

export default Result;
