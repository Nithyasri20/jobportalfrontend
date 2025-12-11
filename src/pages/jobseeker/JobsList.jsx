import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import './JobsList.css';

const JobsList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    jobType: '',
    experience: '',
    location: ''
  });

  // Fetch jobs from API
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        console.log('Fetching jobs from API...');
        const response = await axios.get('https://jobportalbackend-pwzg.onrender.com/api/jobs');
        console.log('Jobs API response:', response.data);
        
        if (!response.data || !Array.isArray(response.data)) {
          throw new Error('Invalid response format from server');
        }
        
        const formattedJobs = response.data.map(job => ({
          ...job,
          // Format the salary if needed
          salary: job.salary ? `$${job.salary.toLocaleString()}` : 'Not specified'
        }));
        
        console.log('Formatted jobs:', formattedJobs);
        setJobs(formattedJobs);
      } catch (error) {
        console.error('Error details:', {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status
        });
        toast.error(`Failed to load jobs: ${error.message}`);
        // Set empty array instead of showing error state
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleApply = (jobId) => {
    // TODO: Implement apply functionality
    toast.success('Application submitted successfully!');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="jobs-list-container">
      <div className="jobs-header">
        <h1>Find Your Dream Job</h1>
        <div className="search-filters">
          <input
            type="text"
            placeholder="Search jobs..."
            className="search-input"
            value={filters.search}
            onChange={(e) => setFilters({...filters, search: e.target.value})}
          />
          <select 
            className="filter-select"
            value={filters.jobType}
            onChange={(e) => setFilters({...filters, jobType: e.target.value})}
          >
            <option value="">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
          <select 
            className="filter-select"
            value={filters.experience}
            onChange={(e) => setFilters({...filters, experience: e.target.value})}
          >
            <option value="">Experience Level</option>
            <option value="Entry">Entry Level</option>
            <option value="Mid">Mid Level</option>
            <option value="Senior">Senior</option>
          </select>
        </div>
      </div>

      <div className="jobs-grid">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job._id} className="job-card">
              <div className="job-card-header">
                <div className="company-logo">
                  {job.companyLogo ? (
                    <img 
                      src={job.companyLogo}
                      alt={job.company}
                      onError={(e) => {
                        // If image fails to load, show a fallback with company initials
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
                </div>
                <div className="job-header-text">
                  <h3>{job.title}</h3>
                  <span className="company-name">{job.company}</span>
                  <span className="job-type">{job.type}</span>
                </div>
              </div>
              <div className="job-location">
                <i className="fas fa-map-marker-alt"></i> {job.location}
              </div>
              <div className="salary">
                <i className="fas fa-money-bill-wave"></i> {job.salary}
              </div>
              <div className="job-description">
                {job.description.substring(0, 150)}...
              </div>
              <div className="job-requirements">
                <strong>Requirements:</strong>
                <ul>
                  {job.requirements.slice(0, 3).map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
              <div className="job-actions">
                <Link to={`/jobs/${job._id}`} className="view-details-btn">
                  View Details
                </Link>
                <button 
                  onClick={() => handleApply(job._id)}
                  className="apply-btn"
                >
                  Apply Now
                </button>
              </div>
              <div className="job-posted">Posted {job.posted}</div>
            </div>
          ))
        ) : (
          <div className="no-jobs">
            <p>No jobs found matching your criteria.</p>
            <button 
              onClick={() => setFilters({
                search: '',
                jobType: '',
                experience: '',
                location: ''
              })}
              className="clear-filters-btn"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsList;
