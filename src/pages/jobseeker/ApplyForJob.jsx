import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import ApplicationForm from '../../components/jobseeker/ApplicationForm';
import './ApplyForJob.css';

const ApplyForJob = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [job, setJob] = useState({
    _id: id || location.state?.jobId,
    title: location.state?.jobTitle || 'Job Application',
    company: location.state?.companyName || 'the company',
    location: location.state?.location || 'Location not specified'
  });
  const [loading, setLoading] = useState(true);
  
  // Get the effective job ID from URL params or location state
  const effectiveJobId = id || location.state?.jobId;
  
  // Check for job ID and fetch job details
  useEffect(() => {
    console.log('Current job ID from URL:', id);
    console.log('Location state:', location.state);
    
    // Use the effectiveJobId from component scope
    
    if (!effectiveJobId) {
      console.error('No job ID found in URL parameters or location state');
      toast.error('Job ID is missing. Please apply from the job listing page.');
      navigate('/jobs');
      return;
    }

    // Update job state with ID and any available data from location state
    setJob(prev => ({
      ...prev,
      _id: effectiveJobId,
      title: location.state?.jobTitle || prev.title,
      company: location.state?.companyName || prev.company,
      location: location.state?.location || prev.location
    }));
    
    // Fetch job details
    const fetchJobDetails = async () => {
      try {
        console.log('Fetching job details for ID:', effectiveJobId);
        const response = await axios.get(`https://jobportalbackend-pwzg.onrender.com/api/jobs/${effectiveJobId}`);
        console.log('Job details response:', response.data);
        
        if (response.data) {
          setJob(prev => ({
            ...prev,
            ...response.data,
            _id: effectiveJobId, // Ensure we keep the correct ID
            title: response.data.title || prev.title,
            company: response.data.company || prev.company,
            location: response.data.location || prev.location
          }));
        }
      } catch (error) {
        console.error('Error fetching job details:', error);
        toast.error('Failed to load job details. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchJobDetails();

    // If we have a pending application from before login, load it
    const pendingApp = localStorage.getItem('pendingApplication');
    if (pendingApp) {
      try {
        const appData = JSON.parse(pendingApp);
        if (appData.jobId === effectiveJobId && appData.formData) {
          console.log('Found pending application:', appData);
          // You might want to pre-fill the form here if needed
        }
      } catch (e) {
        console.error('Error parsing pending application:', e);
        localStorage.removeItem('pendingApplication');
      }
    }
  }, [id, navigate, location.state]);

  // Fetch additional job details
  useEffect(() => {
    const fetchJobDetails = async () => {
      if (!job._id) return;
      
      try {
        console.log('Fetching job details for ID:', job._id);
        const response = await axios.get(`https://jobportalbackend-pwzg.onrender.com/api/jobs/${job._id}`);
        console.log('Job details response:', response.data);
        
        if (response.data) {
          setJob(prev => ({
            ...prev,
            ...response.data,
            title: response.data.title || prev.title,
            company: response.data.company || prev.company,
            location: response.data.location || prev.location
          }));
        }
      } catch (error) {
        console.error('Error fetching job details:', error);
        // Continue with existing job data if API call fails
      }
    };

    if (effectiveJobId) {
      fetchJobDetails();
    }
  }, [effectiveJobId]);

  const handleApplicationSubmit = async (formData) => {
    try {
      console.log('Submitting application for job:', effectiveJobId);
      console.log('Form data:', formData);
      
      if (!effectiveJobId) {
        const error = new Error('Job ID is missing. Please try applying again from the job listing.');
        error.name = 'ValidationError';
        console.error('Job ID missing in handleApplicationSubmit');
        toast.error('Job ID is missing. Please try applying again.');
        throw error;
      }
      
      // Get user token - but don't redirect if not logged in
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || !user.token) {
        // Store the form data temporarily
        const tempApplication = {
          jobId: effectiveJobId,
          formData,
          timestamp: new Date().toISOString()
        };
        localStorage.setItem('pendingApplication', JSON.stringify(tempApplication));
        
        // Navigate to login with the current URL as the return path
        navigate('/login', { 
          state: { 
            from: window.location.pathname,
            message: 'Please login to submit your application',
            redirectTo: window.location.pathname
          } 
        });
        return;
      }
      
      // If we have a pending application from before login, use that data
      const pendingApp = localStorage.getItem('pendingApplication');
      
      // Clear the pending application
      if (pendingApp) {
        localStorage.removeItem('pendingApplication');
      }
      
      // Create FormData for file upload
      const formDataToSend = new FormData();
      
      // Only append resume if it exists
      if (formData.resume) {
        formDataToSend.append('resume', formData.resume);
      }
      
      // Log form data for debugging
      console.log('Form data being sent:');
      for (let [key, value] of formDataToSend.entries()) {
        console.log(key, value);
      }
      
      console.log('Sending request to:', `https://jobportalbackend-pwzg.onrender.com/api/applications/apply/${effectiveJobId}`);
      
      const response = await axios.post(
        `https://jobportalbackend-pwzg.onrender.com/api/applications/apply/${effectiveJobId}`,
        formDataToSend,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${user.token}`,
            'Accept': 'application/json'
          },
          withCredentials: true
        }
      );
      
      if (response.data && response.data.success) {
        toast.success(response.data.message || 'Application submitted successfully!');
        navigate('/jobseeker/applications');
      } else {
        throw new Error(response.data?.message || 'Failed to submit application');
      }
    } catch (error) {
      console.error('Error submitting application:', {
        error: error.message,
        response: error.response?.data,
        status: error.response?.status,
        config: {
          url: error.config?.url,
          method: error.config?.method,
          headers: error.config?.headers
        },
        stack: error.stack
      });
      
      let errorMessage = 'An error occurred while submitting your application';
      
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        const serverError = error.response.data;
        
        if (error.response.status === 400) {
          errorMessage = serverError.message || 'Invalid request. Please check your input and try again.';
        } else if (error.response.status === 401) {
          errorMessage = 'Please log in to submit an application';
          // Redirect to login if token is invalid/expired
          localStorage.removeItem('user');
          navigate('/login', { 
            state: { 
              from: window.location.pathname,
              message: 'Your session has expired. Please log in again.'
            } 
          });
          return;
        } else if (error.response.status === 403) {
          errorMessage = 'You do not have permission to perform this action';
        } else if (error.response.status === 404) {
          errorMessage = 'The job you are trying to apply for could not be found';
          navigate('/jobs');
          return;
        } else if (error.response.status === 500) {
          errorMessage = 'A server error occurred. Please try again later.';
          // Log detailed error for debugging
          console.error('Server error details:', serverError);
        } else {
          errorMessage = serverError.message || `Error: ${error.response.status} - ${error.response.statusText}`;
        }
      } else if (error.request) {
        // The request was made but no response was received
        console.error('No response received:', error.request);
        toast.error('Unable to connect to the server. Please check your connection and try again.');
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error('Request setup error:', error.message);
        toast.error('An error occurred. Please try again.');
      }
      
      if (error.name === 'ValidationError' || error.response?.status === 400) {
        toast.error(error.response?.data?.message || error.message);
      } else if (error.response?.status === 401) {
        toast.error('Please log in to submit an application');
        navigate('/login', { 
          state: { 
            from: `/jobs/${effectiveJobId}`,
            redirectTo: `/jobs/${effectiveJobId}/apply`,
            message: 'Your session has expired. Please log in again.'
          } 
        });
      } else {
        toast.error(error.response?.data?.message || 'Failed to submit application. Please try again.');
      }
      
      throw error; // Re-throw to let the form handle the error state
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading job details...</p>
      </div>
    );
  }

  return (
    <div className="apply-job-container">
      <div className="apply-job-header">
        <h1>Apply for {job?.title || 'Job'}</h1>
        <p>
          {job?.company && <span>at {job.company}</span>}
          {job?.location && <span> • {job.location}</span>}
        </p>
      </div>
      
      <div className="apply-job-content">
        {!id ? (
          <div className="job-not-found">
            <h2>Job ID is missing</h2>
            <p>We couldn't find the job you're trying to apply for.</p>
            <Link to="/jobs" className="btn btn-primary">
              Browse All Jobs
            </Link>
          </div>
        ) : (
          <div className="application-form-container">
            <div className="job-info-card">
              <h3>{job?.title || 'Job Application'}</h3>
              {job?.company && <p><strong>Company:</strong> {job.company}</p>}
              {job?.location && <p><strong>Location:</strong> {job.location}</p>}
              {job?.type && <p><strong>Job Type:</strong> {job.type}</p>}
              {job?.salary && <p><strong>Salary:</strong> {job.salary}</p>}
            </div>
            
            <div className="form-section">
              <h3>Application Form</h3>
              <ApplicationForm 
                jobId={effectiveJobId}
                jobTitle={job?.title}
                companyName={job?.company}
                onSubmit={handleApplicationSubmit}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplyForJob;
