import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import './Dashboard.css';

const JobSeekerDashboard = () => {
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [stats, setStats] = useState({
    applied: 0,
    interviews: 0,
    accepted: 0,
    rejected: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Format date to show time ago
  const formatDate = (dateString) => {
    if (!dateString) return 'Recently';
    
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return date.toLocaleDateString();
  };

  // Format status text for display
  const formatStatus = (status) => {
    if (!status) return 'Applied';
    return status
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  // Get status badge class based on status
  const getStatusBadgeClass = (status) => {
    if (!status) return 'status-badge';
    
    const statusLower = status.toLowerCase();
    if (statusLower.includes('accepted') || statusLower.includes('hired')) {
      return 'status-badge accepted';
    } else if (statusLower.includes('rejected') || statusLower.includes('declined')) {
      return 'status-badge rejected';
    } else if (statusLower.includes('interview') || statusLower.includes('review')) {
      return 'status-badge review';
    }
    return 'status-badge applied';
  };

  // Fetch jobseeker's applications
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const user = JSON.parse(localStorage.getItem('user'));
        
        if (!user?.token) {
          toast.error('Please log in to view your dashboard');
          navigate('/login');
          return;
        }

        const applicationsResponse = await axios.get('https://jobportalbackend-pwzg.onrender.com/api/jobseeker/applications', {
          headers: { 'Authorization': `Bearer ${user.token}` }
        }).catch(err => {
          console.error('Error fetching applications:', err);
          return { data: { success: false, data: [] } };
        });

        // Process applications
        if (applicationsResponse.data?.success) {
          const applications = applicationsResponse.data.data || [];
          setAppliedJobs(applications);
          
          // Calculate stats
          const stats = {
            applied: applications.length,
            interviews: applications.filter(app => 
              ['interviewed', 'under review', 'review'].some(s => 
                app.status?.toLowerCase().includes(s)
              )
            ).length,
            accepted: applications.filter(app => 
              app.status?.toLowerCase().includes('accepted')
            ).length,
            rejected: applications.filter(app => 
              app.status?.toLowerCase().includes('rejected')
            ).length
          };
          setStats(stats);
        }

      } catch (error) {
        console.error('Error in fetchData:', error);
        setError('Failed to load dashboard data. Please try again later.');
        toast.error(error.response?.data?.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <svg className="error-icon" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" clipRule="evenodd" />
          </svg>
          <h3>Something went wrong</h3>
          <p>{error}</p>
          <button 
            className="btn btn-primary" 
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Welcome Section */}
      <div className="welcome-section">
        <h1>Your Job Applications</h1>
        <p>Track the status of your job applications</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Applied</h3>
          <p className="stat-number">{stats.applied}</p>
        </div>
        <div className="stat-card">
          <h3>In Review</h3>
          <p className="stat-number">{stats.interviews}</p>
        </div>
        <div className="stat-card">
          <h3>Accepted</h3>
          <p className="stat-number accepted">{stats.accepted}</p>
        </div>
        <div className="stat-card">
          <h3>Rejected</h3>
          <p className="stat-number rejected">{stats.rejected}</p>
        </div>
      </div>

      {/* Applications List */}
      <div className="applications-section">
        <div className="section-header">
          <h2>Recent Applications</h2>
          <Link to="/jobs" className="btn btn-primary">
            Find More Jobs
          </Link>
        </div>

        {appliedJobs.length > 0 ? (
          <div className="applications-list">
            {appliedJobs.map((application) => (
              <div key={application._id || application.jobId} className="application-card">
                <div className="application-content">
                  <div className="application-header">
                    <h3 className="job-title">{application.title || 'Untitled Position'}</h3>
                    <span className={getStatusBadgeClass(application.status)}>
                      {formatStatus(application.status)}
                    </span>
                  </div>
                  
                  <div className="application-meta">
                    <div className="meta-item">
                      <svg className="meta-icon" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                        <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                      </svg>
                      <span>{application.company || application.recruiter?.company || 'Company not specified'}</span>
                    </div>
                    
                    {application.location && (
                      <div className="meta-item">
                        <svg className="meta-icon" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span>{application.location}</span>
                      </div>
                    )}
                    
                    <div className="meta-item">
                      <svg className="meta-icon" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      <span>Applied {formatDate(application.appliedAt)}</span>
                    </div>
                  </div>
                  
                  {application.updatedAt && new Date(application.updatedAt).getTime() !== new Date(application.appliedAt).getTime() && (
                    <div className="application-update">
                      <svg className="update-icon" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                      </svg>
                      <span>Updated {formatDate(application.updatedAt)}</span>
                    </div>
                  )}
                </div>
                
                <div className="application-actions">
                  <Link to={`/jobs/${application.jobId || application._id}`} className="btn btn-outline">
                    View Job
                  </Link>
                  {application.status?.toLowerCase().includes('accepted') && (
                    <button className="btn btn-primary">
                      Accept Offer
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-applications">
            <div className="no-applications-content">
              <svg 
                className="no-applications-icon"
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3>No applications yet</h3>
              <p>You haven't applied to any jobs yet. Start your job search today!</p>
              <Link to="/jobs" className="btn btn-primary">
                Browse Jobs
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions Section */}
      <div className="quick-actions">
        <h3>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.97 1.61 2.7 3.87 3.21 1.95.43 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z"/>
          </svg>
          Quick Actions
        </h3>
        
        <div className="quick-action-item">
          <div className="icon-container">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <div className="action-content">
            <h4>Complete your profile</h4>
            <p>Add more details to increase your visibility</p>
          </div>
          <span className="action-badge">1 new</span>
        </div>
        
        <div className="quick-action-item">
          <div className="icon-container">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-1.99.9-1.99 2L2 19c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm10 15H4V8h16v11z"/>
            </svg>
          </div>
          <div className="action-content">
            <h4>New job matches</h4>
            <p>5 new jobs match your profile</p>
          </div>
        </div>
        
        <div className="quick-action-item">
          <div className="icon-container">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm0 4c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm6 12H6v-1.4c0-2 4-3.1 6-3.1s6 1.1 6 3.1V19z"/>
            </svg>
          </div>
          <div className="action-content">
            <h4>Upcoming interviews</h4>
            <p>You have 2 interviews scheduled</p>
          </div>
          <span className="action-badge">2 new</span>
        </div>
        
        <div className="quick-action-item">
          <div className="icon-container">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z"/>
            </svg>
          </div>
          <div className="action-content">
            <h4>Application updates</h4>
            <p>3 applications have been updated</p>
          </div>
        </div>
        
        <Link to="/notifications" className="btn">
          View All Notifications
        </Link>
      </div>

      {/* Job Search Tips Section */}
      <div className="job-tips-section">
        <div className="section-header">
          <h2>Job Search Tips</h2>
          <Link to="/jobs" className="btn btn-primary">
            Find All Jobs
          </Link>
        </div>
        
        <div className="tips-grid">
          <div className="tip-card">
            <div className="tip-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z" />
              </svg>
            </div>
            <h3>Resume Tips</h3>
            <p>Tailor your resume for each job application and highlight relevant skills and experiences.</p>
          </div>
          
          <div className="tip-card">
            <div className="tip-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
            </div>
            <h3>Interview Prep</h3>
            <p>Research the company and practice common interview questions to make a great impression.</p>
          </div>
          
          <div className="tip-card">
            <div className="tip-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8c-.45.83-.7 1.79-.7 2.8 0 3.31 2.69 6 6 6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z" />
              </svg>
            </div>
            <h3>Networking</h3>
            <p>Connect with professionals in your field and attend industry events to expand your network.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobSeekerDashboard;