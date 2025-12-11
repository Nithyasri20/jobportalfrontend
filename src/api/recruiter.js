// client/src/api/recruiter.js
import api from './api';

const recruiterApi = {
  // Job related endpoints
  createJob: (jobData) => api.post('/recruiter/jobs', jobData),
  getPostedJobs: () => api.get('/recruiter/jobs'),
  getJob: (jobId) => api.get(`/recruiter/jobs/${jobId}`),
  updateJob: (jobId, jobData) => api.put(`/recruiter/jobs/${jobId}`, jobData),
  deleteJob: (jobId) => api.delete(`/recruiter/jobs/${jobId}`),

  // Application related endpoints
  getJobApplications: (jobId) => api.get(`/recruiter/jobs/${jobId}/applications`),

  // Update application status
  // Ensure status is passed as a string: { status: 'accepted' | 'rejected' | ... }
  updateApplicationStatus: (applicationId, status) => {
    if (!applicationId) throw new Error('Application ID is required');
    if (!status || typeof status !== 'string') throw new Error('Status must be a string');

    return api.put(`/recruiter/applications/${applicationId}`, { status });
  },
};

export default recruiterApi;
