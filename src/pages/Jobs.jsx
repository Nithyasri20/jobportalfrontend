import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Jobs.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    type: '',
  });

  // Mock data - replace with actual API call
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // Replace with actual API call
        // const response = await fetch('/api/jobs');
        // const data = await response.json();
        // setJobs(data);
        
        // Mock data
        setTimeout(() => {
          setJobs([
            {
              _id: '1',
              title: 'Frontend Developer',
              company: 'Tech Corp',
              location: 'New York, NY',
              type: 'Full-time',
              salary: '$80,000 - $120,000',
              description: 'We are looking for a skilled Frontend Developer to join our team...',
            },
            {
              _id: '2',
              title: 'UX Designer',
              company: 'Design Hub',
              location: 'Remote',
              type: 'Contract',
              salary: '$70,000 - $100,000',
              description: 'Looking for a creative UX Designer to create amazing user experiences...',
            },
            {
              _id: '3',
              title: 'Backend Engineer',
              company: 'Data Systems Inc',
              location: 'San Francisco, CA',
              type: 'Full-time',
              salary: '$90,000 - $140,000',
              description: 'Join our team as a Backend Engineer to build scalable systems...',
            },
          ]);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching jobs:', error);
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                         job.company.toLowerCase().includes(filters.search.toLowerCase());
    const matchesLocation = !filters.location || 
                          job.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesType = !filters.type || job.type === filters.type;
    
    return matchesSearch && matchesLocation && matchesType;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="jobs-container">
      <div className="jobs-header">
        <h1>Find Your Dream Job</h1>
        <p>Browse through our latest job listings</p>
      </div>

      {/* Filters */}
      <div className="filter-form">
        <div className="filter-grid">
          <div className="form-group">
            <label htmlFor="search">Keywords</label>
            <input
              type="text"
              name="search"
              id="search"
              value={filters.search}
              onChange={handleFilterChange}
              placeholder="Job title, company"
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              type="text"
              name="location"
              id="location"
              value={filters.location}
              onChange={handleFilterChange}
              placeholder="City, state, or remote"
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="type">Job Type</label>
            <select
              id="type"
              name="type"
              value={filters.type}
              onChange={handleFilterChange}
              className="form-control"
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
              <option value="Remote">Remote</option>
            </select>
          </div>
          <div className="form-group">
            <button
              type="button"
              onClick={() => setFilters({ search: '', location: '', type: '' })}
              className="btn-clear w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="job-grid">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div key={job._id} className="job-card">
              <Link to={`/jobs/${job._id}`} className="job-card-link">
                <div className="job-card-content">
                  <div className="job-header">
                    <h3 className="job-title">{job.title}</h3>
                    <span className="job-type">{job.type}</span>
                  </div>
                  <span className="job-company">{job.company}</span>
                  <p className="job-description">{job.description}</p>
                  <div className="job-meta">
                    <span className="job-location">
                      <svg className="location-icon" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      {job.location}
                    </span>
                    <span className="job-salary">{job.salary}</span>
                  </div>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <div className="no-jobs">
            <svg className="no-jobs-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3>No jobs found</h3>
            <p>Try adjusting your search or filter to find what you're looking for.</p>
            <button
              type="button"
              onClick={() => setFilters({ search: '', location: '', type: '' })}
              className="btn-clear"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;