import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import './JobDetail.css';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Debug: Log the ID when component mounts or ID changes
  useEffect(() => {
    console.log('Current job ID:', id);
  }, [id]);

  // Fetch job details
  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        console.log('Fetching job with ID:', id);
        const response = await axios.get(`https://jobportalbackend-pwzg.onrender.com/api/jobs/${id}`);
        console.log('Job data received:', response.data);
        
        // Ensure required fields have default values
        const jobData = {
          ...response.data,
          title: response.data.title || 'Job Title Not Specified',
          company: response.data.company || 'Company Not Specified',
          location: response.data.location || 'Location Not Specified',
          type: response.data.type || 'Full-time',
          salary: response.data.salary || 'Negotiable',
          description: response.data.description || 'No job description available.',
          requirements: Array.isArray(response.data.requirements) && response.data.requirements.length > 0 
            ? response.data.requirements 
            : ['No specific requirements listed'],
          responsibilities: Array.isArray(response.data.responsibilities) && response.data.responsibilities.length > 0 
            ? response.data.responsibilities 
            : ['No specific responsibilities listed'],
          benefits: Array.isArray(response.data.benefits) && response.data.benefits.length > 0 
            ? response.data.benefits 
            : ['Competitive salary', 'Flexible working hours', 'Health insurance'],
          companyInfo: {
            name: response.data.company || 'Company Not Specified',
            website: response.data.companyWebsite || '#',
            size: response.data.companySize || 'Not specified',
            industry: response.data.industry || 'Not specified',
            description: response.data.companyDescription || 'No company description available.',
            logo: response.data.companyLogo || null
          },
          createdAt: response.data.createdAt || new Date().toISOString()
        };
        
        setJob(jobData);
      } catch (error) {
        console.error('Error fetching job:', {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status
        });
        toast.error('Failed to load job details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchJob();
    } else {
      toast.error('No job ID provided');
      navigate('/jobs');
    }
  }, [id, navigate]);

  const handleApplyClick = (e) => {
    e.preventDefault();
    console.log('Apply button clicked. Job ID:', id);
    
    // Get the job ID from the URL params if not available in state
    const jobId = id || window.location.pathname.split('/').pop();
    
    if (!jobId) {
      console.error('Job ID is missing in URL');
      toast.error('Job ID is missing. Please try again.');
      return;
    }
    
    console.log('Navigating to application form with job ID:', jobId);
    
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user || !user.token) {
      // If not logged in, redirect to login with return URL
      toast('Please login to apply for this job', { icon: '🔒' });
      navigate('/login', { 
        state: { 
          from: window.location.pathname,
          redirectTo: `/jobs/${jobId}/apply`,
          message: 'Please login to apply for this position',
          jobData: {
            jobId: jobId,
            jobTitle: job?.title,
            companyName: job?.company,
            location: job?.location
          }
        } 
      });
    } else {
      // If logged in, go directly to application form with all necessary data
      console.log('Navigating to application form for job:', jobId);
      navigate(`/jobs/${jobId}/apply`, {
        state: {
          jobId: jobId,
          jobTitle: job?.title || 'Job Application',
          companyName: job?.company || 'the company',
          location: job?.location || 'Location not specified'
        }
      });
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="job-not-found">
        <h2>Job not found</h2>
        <p>The job you're looking for doesn't exist or has been removed.</p>
        <Link to="/jobs" className="back-to-jobs">
          Browse All Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="job-detail-container">
      <div className="job-header">
        <div className="job-header-content">
          <div className="job-title-section">
            <h1>{job.title}</h1>
            <div className="job-posted">Posted {new Date(job.createdAt || new Date()).toLocaleDateString()}</div>
          </div>
          
          <div className="job-meta">
            <div className="company-info">
              <div className="company-logo">
                {job.companyLogo ? (
                  <img 
                    src={job.companyLogo}
                    alt={job.company}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = document.createElement('div');
                      fallback.className = 'company-logo-fallback';
                      fallback.textContent = job.company ? job.company.charAt(0).toUpperCase() : 'J';
                      e.target.parentNode.appendChild(fallback);
                    }}
                  />
                ) : (
                  <div className="company-logo-fallback">
                    {job.company ? job.company.charAt(0).toUpperCase() : 'J'}
                  </div>
                )}
                <div className="company-details">
                  <h3 className={!job.company || job.company === 'Company Not Specified' ? 'not-specified' : ''}>
                    {job.company || 'Company Not Specified'}
                  </h3>
                  <div className="company-meta">
                    <span className="location">
                      <i className="fas fa-map-marker-alt"></i> {job.location}
                    </span>
                    {job.companyWebsite && (
                      <a 
                        href={job.companyWebsite.startsWith('http') ? job.companyWebsite : `https://${job.companyWebsite}`}
                        className="company-website"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="fas fa-globe"></i> Website
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="job-tags">
              <span className="job-type">
                <i className="fas fa-briefcase"></i> {job.type || 'Full-time'}
              </span>
              <span className="salary">
                <i className="fas fa-money-bill-wave"></i> {job.salary || 'Negotiable'}
              </span>
              <span className="location-tag">
                <i className="fas fa-map-marker-alt"></i> {job.location || 'Location Not Specified'}
              </span>
            </div>
          </div>
        </div>
        
        <div className="job-actions">
          <button 
            onClick={handleApplyClick}
            className="apply-now-btn"
          >
            Apply Now
          </button>
          <button className="save-job-btn">
            <i className="far fa-bookmark"></i> Save
          </button>
        </div>
      </div>

      <div className="job-content">
        <div className="job-main">
          <section className="job-section">
            <h2>Job Description</h2>
            <p>{job.description}</p>
          </section>

          <section className="job-section">
            <h2>Requirements</h2>
            <ul className="requirements-list">
              {job.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </section>

          <section className="job-section">
            <h2>Responsibilities</h2>
            <ul className="responsibilities-list">
              {job.responsibilities.map((resp, index) => (
                <li key={index}>{resp}</li>
              ))}
            </ul>
          </section>

          <section className="job-section">
            <h2>Benefits</h2>
            <ul className="benefits-list">
              {job.benefits.map((benefit, index) => (
                <li key={index}>
                  <i className="fas fa-check-circle"></i> {benefit}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="job-sidebar">
          <div className="company-card">
            <div className="company-header">
              <div className="company-logo">
                {job.companyInfo.logo ? (
                  <img 
                    src={job.companyInfo.logo}
                    alt={`${job.company} logo`}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = document.createElement('div');
                      fallback.className = 'company-logo-fallback';
                      fallback.textContent = job.companyInfo.name ? job.companyInfo.name.charAt(0).toUpperCase() : 'C';
                      e.target.parentNode.appendChild(fallback);
                    }}
                  />
                ) : (
                  <div className="company-logo-fallback">
                    {job.companyInfo.name ? job.companyInfo.name.charAt(0).toUpperCase() : 'C'}
                  </div>
                )}
              </div>
              <h3>{job.companyInfo.name}</h3>
              <a 
                href={job.companyInfo.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="company-website"
              >
                Visit Website <i className="fas fa-external-link-alt"></i>
              </a>
            </div>
            <div className="company-details">
              <div className="company-detail">
                <i className="fas fa-users"></i>
                <span>{job.companyInfo.size} employees</span>
              </div>
              <div className="company-detail">
                <i className="fas fa-industry"></i>
                <span>{job.companyInfo.industry}</span>
              </div>
            </div>
            <p className="company-description">
              {job.companyInfo.description}
            </p>
          </div>

          <div className="related-jobs">
            <h3>Similar Jobs</h3>
            {/* TODO: Add related jobs component */}
            <p className="no-jobs">No similar jobs found</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default JobDetail;
