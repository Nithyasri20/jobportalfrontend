// client/src/pages/recruiter/JobsList.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaUserFriends } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { recruiterApi } from '../../api/api';
import './JobList.css';

const JobsList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await recruiterApi.getJobs();
        setJobs(response.data.data);
      } catch (error) {
        console.error('Error fetching jobs:', error);
        toast.error(error.response?.data?.message || 'Failed to fetch jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleDelete = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await recruiterApi.deleteJob(jobId);
        setJobs(jobs.filter(job => job._id !== jobId));
        toast.success('Job deleted successfully');
      } catch (error) {
        console.error('Error deleting job:', error);
        toast.error(error.response?.data?.message || 'Failed to delete job');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="job-list-container">
      <div className="job-list-header">
        <h2 className="job-list-title">Posted Jobs</h2>
        <Link to="/recruiter/post-job" className="new-job-btn">
          Post New Job
        </Link>
      </div>

      {jobs.length === 0 ? (
        <div className="no-jobs-message">
          <p>You haven't posted any jobs yet.</p>
          <Link to="/recruiter/post-job">
            Post your first job
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="job-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Applications</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td className="job-title-cell">
                    <span className="job-title">{job.title}</span>
                    <span className="job-location">{job.location}</span>
                  </td>
                  <td>
                    <span className="job-type">{job.jobType}</span>
                  </td>
                  <td>
                    <div className="applications-count">
                      <FaUserFriends />
                      <span>{job.applicantsCount || 0} application{job.applicantsCount !== 1 ? 's' : ''}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${job.status === 'active' ? 'status-active' : 'status-inactive'}`}>
                      {job.status || 'Active'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <Link
                        to={`/recruiter/jobs/${job._id}/applications`}
                        className="action-btn"
                        title="View Applications"
                      >
                        <FaUserFriends />
                      </Link>
                      <Link
                        to={`/recruiter/jobs/${job._id}/edit`}
                        className="action-btn"
                        title="Edit Job"
                      >
                        <FaEdit />
                      </Link>
                      <button
                        onClick={() => handleDelete(job._id)}
                        className="action-btn delete"
                        title="Delete Job"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default JobsList;