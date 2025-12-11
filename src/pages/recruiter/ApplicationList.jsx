// client/src/pages/recruiter/ApplicationList.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaDownload, FaCheck, FaTimes, FaArrowLeft } from 'react-icons/fa';
import { toast } from 'react-toastify';
import recruiterApi from '../../api/recruiter';
import './ApplicationList.css';

const ApplicationList = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [jobTitle, setJobTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState({});

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);
        const response = await recruiterApi.getJobApplications(jobId);
        console.log('Applications response:', response.data);

        if (response.data.success) {
          setApplications(response.data.data || []);
          setJobTitle(response.data.jobTitle || '');
        } else {
          toast.error(response.data.message || 'Failed to fetch applications');
        }
      } catch (error) {
        console.error('Error fetching applications:', error);
        toast.error(error.response?.data?.message || 'Failed to fetch applications');
      } finally {
        setLoading(false);
      }
    };

    if (jobId) {
      fetchApplications();
    }
  }, [jobId]);

  const updateApplicationStatus = async (applicationId, status) => {
    try {
      setUpdatingStatus(prev => ({ ...prev, [applicationId]: status }));

      // FIX: pass status as string (not object)
      const response = await recruiterApi.updateApplicationStatus(applicationId, status);

      if (response.data.success) {
        setApplications(applications.map(app =>
          app._id === applicationId ? { ...app, status } : app
        ));
        toast.success('Application status updated successfully');
      } else {
        toast.error(response.data.message || 'Failed to update status');
      }
    } catch (error) {
      console.error('Error updating application status:', error);
      toast.error(error.response?.data?.message || 'Failed to update application status');
    } finally {
      setUpdatingStatus(prev => {
        const newState = { ...prev };
        delete newState[applicationId];
        return newState;
      });
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!applications.length) {
    return (
      <div className="no-applications">
        <p>No applications received yet</p>
        <button
          onClick={() => navigate(-1)}
          className="applications-header__back-button"
        >
          <FaArrowLeft className="mr-2" /> Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="applications-container">
      <div className="applications-header">
        <h1>Job Applications{jobTitle && `: ${jobTitle}`}</h1>
        <button
          onClick={() => navigate(-1)}
          className="applications-header__back-button"
        >
          <FaArrowLeft className="mr-2" /> Back to Jobs
        </button>
      </div>

      <div className="applications-table-container">
        <table className="applications-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Email</th>
              <th>Status</th>
              <th>Applied On</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application._id}>
                <td>
                  <div className="applicant-name">
                    {application.user?.name || 'N/A'}
                  </div>
                  {application.user?.phone && (
                    <div className="applicant-email">
                      {application.user.phone}
                    </div>
                  )}
                </td>
                <td className="applicant-email">
                  {application.user?.email || 'N/A'}
                </td>
                <td>
                  <span
                    className={`status-badge ${
                      application.status === 'accepted'
                        ? 'status-accepted'
                        : application.status === 'rejected'
                          ? 'status-rejected'
                          : 'status-pending'
                    }`}
                  >
                    {application.status || 'pending'}
                  </span>
                </td>
                <td>
                  {new Date(application.appliedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </td>
                <td>
                  <div className="action-buttons">
                    {application.status !== 'accepted' && (
                      <button
                        onClick={() => updateApplicationStatus(application._id, 'accepted')}
                        className={`action-button accept ${updatingStatus[application._id] === 'accepted' ? 'updating' : ''}`}
                        title="Accept"
                        disabled={updatingStatus[application._id]}
                      >
                        {updatingStatus[application._id] === 'accepted' ? (
                          <span className="button-loader"></span>
                        ) : (
                          <FaCheck />
                        )}
                      </button>
                    )}
                    {application.status !== 'rejected' && (
                      <button
                        onClick={() => updateApplicationStatus(application._id, 'rejected')}
                        className={`action-button reject ${updatingStatus[application._id] === 'rejected' ? 'updating' : ''}`}
                        title="Reject"
                        disabled={updatingStatus[application._id]}
                      >
                        {updatingStatus[application._id] === 'rejected' ? (
                          <span className="button-loader"></span>
                        ) : (
                          <FaTimes />
                        )}
                      </button>
                    )}
                    {application.user?.resume && (
                      <a
                        href={application.user.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-button download"
                        title="Download Resume"
                      >
                        <FaDownload />
                      </a>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApplicationList;
