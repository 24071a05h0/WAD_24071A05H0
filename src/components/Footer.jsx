import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} ExamPro Online Examination System. All rights reserved.</p>
        <p className="footer-id">24071a05h0</p>
      </div>
    </footer>
  );
};

export default Footer;
