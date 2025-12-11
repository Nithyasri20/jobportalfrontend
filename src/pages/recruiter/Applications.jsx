import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaFileAlt, FaUser, FaCalendarAlt, FaEnvelope, FaFilePdf, FaBriefcase, FaBuilding, FaMapMarkerAlt, FaChevronDown, FaChevronUp, FaSpinner } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import './RecruiterDashboard.css';

// Mock data for testing
const mockJobs = [
  {
    _id: '1',
    title: 'Senior Frontend Developer',
    company: 'Tech Corp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    postedDate: new Date().toISOString(),
    applications: [
      {
        _id: 'app1',
        jobSeeker: {
          name: 'John Doe',
          email: 'john.doe@example.com',
          experience: '5+ years',
          skills: ['React', 'JavaScript', 'Redux', 'HTML/CSS']
        },
        status: 'New',
        appliedDate: new Date().toISOString(),
        resume: 'resume1.pdf'
      },
      {
        _id: 'app2',
        jobSeeker: {
          name: 'Jane Smith',
          email: 'jane.smith@example.com',
          experience: '3+ years',
          skills: ['Angular', 'TypeScript', 'Node.js']
        },
        status: 'In Review',
        appliedDate: new Date().toISOString(),
        resume: 'resume2.pdf'
      }
    ]
  },
  {
    _id: '2',
    title: 'UX/UI Designer',
    company: 'Design Hub',
    location: 'Remote',
    type: 'Contract',
    postedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    applications: [
      {
        _id: 'app3',
        jobSeeker: {
          name: 'Alex Johnson',
          email: 'alex.j@example.com',
          experience: '4+ years',
          skills: ['Figma', 'Sketch', 'UI/UX', 'Prototyping']
        },
        status: 'New',
        appliedDate: new Date().toISOString(),
        resume: 'resume3.pdf'
      }
    ]
  }
];

const Applications = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [expandedJob, setExpandedJob] = useState(null);

  // Fetch jobs posted by the recruiter
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        
        // Try to fetch from the API first
        try {
          const baseURL = process.env.REACT_APP_API_URL || 'https://jobportalbackend-pwzg.onrender.com';
          const url = `${baseURL}/api/recruiter/jobs`;
          
          const response = await axios.get(url, {
            headers: {
              'Authorization': `Bearer ${user?.token}`,
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            }
          });
          
          if (response.data && Array.isArray(response.data)) {
            console.log('Jobs fetched successfully:', response.data);
            setJobs(response.data);
            setError(null);
            return;
          }
        } catch (apiError) {
          console.warn('API request failed, using mock data', apiError);
        }
        
        // Fallback to mock data if API fails or returns invalid data
        console.log('Using mock data');
        setJobs(mockJobs);
        setError(null);
        
      } catch (err) {
        console.error('Error in fetchJobs:', err);
        setError('Failed to load applications. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    // Use a small delay to show loading state (for demo purposes)
    const timer = setTimeout(() => {
      fetchJobs();
    }, 500);
    
    return () => clearTimeout(timer);
  }, [user]);

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleJobExpansion = (jobId) => {
    setExpandedJob(expandedJob === jobId ? null : jobId);
  };

  const handleStatusUpdate = async (jobId, applicationId, newStatus) => {
    try {
      // Update status in the backend
      await axios.put(
        `/api/applications/${applicationId}/status`,
        { status: newStatus },
        {
          headers: {
            'Authorization': `Bearer ${user.token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      // Update the UI
      const updatedJobs = jobs.map(job => {
        if (job._id === jobId) {
          const updatedApplications = job.applications.map(app => 
            app._id === applicationId ? { ...app, status: newStatus } : app
          );
          return { ...job, applications: updatedApplications };
        }
        return job;
      });
      
      setJobs(updatedJobs);
    } catch (error) {
      console.error('Error updating application status:', error);
      // Show error message to the user
      setError('Failed to update application status. Please try again.');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Show loading state
  if (loading) {
    return (
      <div className="loading-container">
        <FaSpinner className="animate-spin text-4xl text-blue-500 mb-4" />
        <p className="text-lg text-gray-600">Loading applications...</p>
      </div>
    );
  }

  // Show error message if there's an error
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-6 text-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full">
          <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Applications</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              Try Again
            </button>
            <button
              onClick={() => setJobs(mockJobs)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
            >
              Use Demo Data
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (filteredJobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-6 text-center">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 max-w-md w-full">
          <FaBriefcase className="mx-auto text-4xl text-blue-500 mb-4" />
          <h3 className="text-xl font-medium text-gray-800 mb-2">No Jobs Found</h3>
          <p className="text-gray-600 mb-6">
            {searchTerm 
              ? 'No jobs match your search. Try different keywords.'
              : 'You haven\'t posted any jobs yet. Get started by posting your first job!'}
          </p>
          {!searchTerm && (
            <Link
              to="/recruiter/post-job"
              className="inline-block px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              Post a Job
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="applications-container">
      <div className="applications-header">
        <h2>Posted Jobs</h2>
        <div className="applications-actions">
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search jobs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="jobs-list">
        {filteredJobs.map((job) => (
          <div key={job._id} className="job-card">
            <div 
              className="job-summary"
              onClick={() => toggleJobExpansion(job._id)}
            >
              <div className="job-title-container">
                <h3>{job.title}</h3>
                <span className="job-company">
                  <FaBuilding className="meta-icon" /> {job.company}
                </span>
              </div>
              <div className="job-meta">
                <span><FaMapMarkerAlt className="meta-icon" /> {job.location}</span>
                <span><FaBriefcase className="meta-icon" /> {job.type}</span>
                <span><FaCalendarAlt className="meta-icon" /> Posted on {formatDate(job.postedDate)}</span>
              </div>
              <div className="applications-count">
                {job.applications.length} {job.applications.length === 1 ? 'Application' : 'Applications'}
              </div>
              <div className={`expand-icon ${expandedJob === job._id ? 'expanded' : ''}`}>
                {expandedJob === job._id ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            </div>

            {expandedJob === job._id && (
              <div className="applications-list">
                {job.applications.map((application) => (
                  <div key={application._id} className="application-card">
                    <div className="application-details">
                      <div className="applicant-info">
                        <div className="applicant-name">
                          <FaUser className="meta-icon" />
                          <span>{application.jobSeeker.name}</span>
                        </div>
                        <div className="applicant-contact">
                          <a 
                            href={`mailto:${application.jobSeeker.email}`} 
                            className="contact-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <FaEnvelope className="meta-icon" />
                            {application.jobSeeker.email}
                          </a>
                        </div>
                        <div className="application-meta">
                          <span>Experience: {application.jobSeeker.experience}</span>
                          <span>Applied: {formatDate(application.appliedDate)}</span>
                        </div>
                        <div className="skills-section">
                          <span className="skills-label">Skills:</span>
                          <div className="skills-list">
                            {application.jobSeeker.skills.map((skill, index) => (
                              <span key={index} className="skill-tag">{skill}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="application-actions">
                      <div className="status-section">
                        <label>Status:</label>
                        <select
                          value={application.status}
                          onChange={(e) => handleStatusUpdate(job._id, application._id, e.target.value)}
                          className={`status-select status-${application.status.toLowerCase().replace(' ', '-')}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option value="New">New</option>
                          <option value="In Review">In Review</option>
                          <option value="Interview">Interview</option>
                          <option value="Hired">Hired</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                      <div className="action-buttons">
                        <button 
                          className="resume-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Handle view resume
                            // Open the resume file from the server
                            window.open(`${process.env.REACT_APP_API_URL}/uploads/resumes/${application.resume}`, '_blank');
                          }}
                        >
                          <FaFilePdf /> View Resume
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Applications;
