import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          JobPortal
        </Link>
        
        <div className="menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <i className={isMenuOpen ? 'fas fa-times' : 'fas fa-bars'} />
        </div>

        <ul className={isMenuOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className='nav-item'>
            <Link 
              to='/' 
              className={`nav-links ${isActive('/') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li className='nav-item'>
            <Link
              to='/jobs'
              className={`nav-links ${isActive('/jobs') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Find Jobs
            </Link>
          </li>
          <li className='nav-item'>
            <Link
              to='/about'
              className={`nav-links ${isActive('/about') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
          </li>
          <li className='nav-item'>
            <Link
              to='/contact'
              className={`nav-links ${isActive('/contact') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </li>

          {user ? (
            <li className='nav-item'>
              <div className='nav-user-menu'>
                <div className='nav-user'>
                  <span className='user-avatar'>
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                  <span className='user-name'>{user.name}</span>
                </div>
                <div className='dropdown-menu'>
                  <Link
                    to={user.role === 'jobseeker' ? '/jobseeker' : '/recruiter'}
                    className='dropdown-item'
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className='dropdown-item logout'
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </li>
          ) : (
            <li className='nav-item nav-btns'>
              <Link
                to='/login'
                className='nav-links-mobile'
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
              <Link
                to='/register'
                className='nav-links-mobile'
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </Link>
              <div className='nav-btns-container'>
                <Link to='/login' className='btn btn-outline'>
                  Sign In
                </Link>
                <Link to='/register' className='btn btn-primary'>
                  Sign Up
                </Link>
              </div>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;