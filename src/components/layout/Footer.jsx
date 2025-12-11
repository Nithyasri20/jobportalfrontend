import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>JobPortal</h3>
            <p>Connecting talented professionals with great companies.</p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/jobs">Find Jobs</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>For Job Seekers</h3>
            <ul className="footer-links">
              <li><Link to="/register">Create Account</Link></li>
              <li><Link to="/jobs">Browse Jobs</Link></li>
              <li><Link to="/jobseeker/dashboard">Job Seeker Dashboard</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>For Employers</h3>
            <ul className="footer-links">
              <li><Link to="/register">Post a Job</Link></li>
              <li><Link to="/recruiter/dashboard">Recruiter Dashboard</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="copyright">
          &copy; {currentYear} JobPortal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;