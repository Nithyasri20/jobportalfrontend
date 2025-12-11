import axios from 'axios';

const API_URL = 'https://jobportalbackend-pwzg.onrender.com/api/jobs';

// Get all jobs
export const getJobs = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
};

// Get job by ID
export const getJobById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching job:', error);
    throw error;
  }
};

// Apply for a job
export const applyForJob = async (jobId, formData) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    };

    const response = await axios.post(
      `${API_URL}/${jobId}/apply`,
      formData,
      config
    );
    
    return response.data;
  } catch (error) {
    console.error('Error applying for job:', error);
    throw error;
  }
};
