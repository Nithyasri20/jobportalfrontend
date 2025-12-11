// client/src/pages/recruiter/RecruiterDashboard.jsx
import { useEffect, useState } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { FaBriefcase, FaClipboardList, FaHome, FaSignOutAlt, FaBuilding, FaUsers, FaChartLine } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import './RecruiterDashboard.css';

const RecruiterDashboard = ({ children }) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    postedJobs: 0,
    applications: 0,
    activeJobs: 0
  });

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FaHome />, path: '/recruiter' },
    { id: 'post-job', label: 'Post a Job', icon: <FaClipboardList />, path: '/recruiter/post-job' },
    { id: 'jobs', label: 'Posted Jobs', icon: <FaBriefcase />, path: '/recruiter/jobs' },
    { id: 'applications', label: 'Applications', icon: <FaUsers />, path: '/recruiter/applications' },
  ];

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Simulate API call to fetch stats
    const fetchStats = async () => {
      // Replace with actual API call
      setTimeout(() => {
        setStats({
          postedJobs: 12,
          applications: 45,
          activeJobs: 5
        });
      }, 500);
    };

    fetchStats();
  }, []);

  // Update active tab based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    const activeItem = menuItems.find(item => currentPath.startsWith(item.path));
    if (activeItem) {
      setActiveTab(activeItem.id);
    }
  }, [location.pathname, menuItems]);

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <div className="dashboard-container">
      {/* Welcome Section */}
      <div className="welcome-section">
        <h1>Welcome back, {user?.name || 'Recruiter'}!</h1>
        <p>Here's what's happening with your job postings</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Posted Jobs</h3>
          <p>{stats.postedJobs}</p>
        </div>
        <div className="stat-card">
          <h3>Total Applications</h3>
          <p>{stats.applications}</p>
        </div>
        <div className="stat-card">
          <h3>Active Jobs</h3>
          <p>{stats.activeJobs}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="dashboard-main">
          {children || <Outlet />}
        </div>
        
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="sidebar-section">
            <h3>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M13 10h5l-6 6-6-6h5V3h2v7zm-9 9h16v-7h2v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-8h2v7z" />
              </svg>
              Quick Actions
            </h3>
            <Link to="/recruiter/post-job" className="action-button">
              <FaClipboardList className="action-icon" />
              <span>Post a New Job</span>
            </Link>
            <Link to="/recruiter/applications" className="action-button">
              <FaUsers className="action-icon" />
              <span>View Applications</span>
            </Link>
          </div>
          
          <div className="sidebar-section">
            <h3>Recent Activity</h3>
            <div className="activity-item">
              <div className="activity-icon">
                <FaChartLine />
              </div>
              <div className="activity-details">
                <p>5 new applications received</p>
                <span className="activity-time">2 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <FaBuilding />
              </div>
              <div className="activity-details">
                <p>Job "Senior Developer" published</p>
                <span className="activity-time">1 day ago</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default RecruiterDashboard;