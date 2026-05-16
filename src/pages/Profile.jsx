import './Pages.css';

const Profile = () => {
  return (
    <div className="container page-content">
      <div className="profile-wrap">
        <div className="profile-header-box">
          <div className="avatar-large">S</div>
          <div className="profile-info">
            <h2>Srishanth Reddy</h2>
            <span className="profile-id-tag">Student ID: 24071a05h0</span>
          </div>
        </div>

        <div className="history-section">
          <h3>Recent Performance</h3>
          <table className="history-table">
            <thead>
              <tr>
                <th>Exam Name</th>
                <th>Date</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Web Development Final</strong></td>
                <td>May 15, 2026</td>
                <td><span className="score-pill">95%</span></td>
              </tr>
              <tr>
                <td><strong>Data Structures Quiz</strong></td>
                <td>May 10, 2026</td>
                <td><span className="score-pill">88%</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Profile;
