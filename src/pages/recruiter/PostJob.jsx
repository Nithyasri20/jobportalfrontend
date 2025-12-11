// client/src/pages/recruiter/PostJob.jsx
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import recruiterApi from '../../api/recruiter';
import './PostJob.css';

const PostJob = () => {
  const { jobId } = useParams();
  const isEditMode = !!jobId;
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // Fetch job data if in edit mode
  useEffect(() => {
    const fetchJob = async () => {
      if (!isEditMode) return;
      
      try {
        const response = await recruiterApi.getJob(jobId);
        const job = response.data.data;
        
        // Pre-fill the form with existing job data
        reset({
          title: job.title,
          description: job.description,
          requirements: job.requirements?.join(', '),
          location: job.location,
          salary: job.salary,
          jobType: job.jobType,
          status: job.status
        });
      } catch (error) {
        console.error('Error fetching job:', error);
        toast.error('Failed to load job data');
        navigate('/recruiter/jobs');
      }
    };

    fetchJob();
  }, [jobId, isEditMode, reset, navigate]);

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      
      // Format the data before sending
      const formattedData = {
        title: data.title?.trim(),
        description: data.description?.trim(),
        requirements: data.requirements
          ? data.requirements.split(',').map(item => item.trim()).filter(Boolean)
          : [],
        location: data.location?.trim() || 'Remote',
        salary: data.salary ? Number(data.salary.toString().trim()) : 0,
        jobType: data.jobType,
        status: data.status || 'open'
      };
      
      console.log(`${isEditMode ? 'Updating' : 'Creating'} job:`, formattedData);
      
      // Make the appropriate API call based on mode
      let response;
      if (isEditMode) {
        response = await recruiterApi.updateJob(jobId, formattedData);
      } else {
        response = await recruiterApi.createJob(formattedData);
      }
      
      if (response.data) {
        toast.success(`Job ${isEditMode ? 'updated' : 'posted'} successfully!`, {
          position: 'top-center',
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true
        });
        navigate('/recruiter/jobs');
      }
    } catch (error) {
      console.error(`Error ${isEditMode ? 'updating' : 'posting'} job:`, error);
      
      let errorMessage = `Failed to ${isEditMode ? 'update' : 'post'} job. `;
      if (error.response?.data?.message) {
        errorMessage += error.response.data.message;
      } else {
        errorMessage += 'Please try again.';
      }
      
      toast.error(errorMessage, {
        position: 'top-center',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="post-job-container">
      <h2 className="post-job-title">{isEditMode ? 'Edit Job' : 'Post a New Job'}</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="post-job-form">
        <div className="form-group">
          <label htmlFor="title">Job Title</label>
          <input
            id="title"
            type="text"
            {...register('title', { required: 'Job title is required' })}
            className={errors.title ? 'form-control error' : 'form-control'}
          />
          {errors.title && <span className="error-message">{errors.title.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Job Description</label>
          <textarea
            id="description"
            rows="5"
            {...register('description', { required: 'Job description is required' })}
            className={errors.description ? 'form-control error' : 'form-control'}
          ></textarea>
          {errors.description && <span className="error-message">{errors.description.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="requirements">Requirements (comma-separated)</label>
          <textarea
            id="requirements"
            rows="3"
            {...register('requirements')}
            className="form-control"
            placeholder="e.g., 3+ years experience, React, Node.js"
          ></textarea>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              {...register('location')}
              className="form-control"
              placeholder="e.g., Remote, New York, etc."
            />
          </div>

          <div className="form-group">
            <label htmlFor="salary">Salary (₹)</label>
            <input
              id="salary"
              type="number"
              {...register('salary')}
              className="form-control"
              placeholder="e.g., 50000"
            />
          </div>

          <div className="form-group">
            <label htmlFor="jobType">Job Type</label>
            <select
              id="jobType"
              {...register('jobType', { required: 'Job type is required' })}
              className={errors.jobType ? 'form-control error' : 'form-control'}
            >
              <option value="">Select job type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
            {errors.jobType && <span className="error-message">{errors.jobType.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              {...register('status')}
              className="form-control"
              defaultValue="open"
            >
              <option value="open">Open</option>
              <option value="closed">Closed</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={() => navigate('/recruiter/jobs')}
            className="cancel-button"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              'Saving...'
            ) : isEditMode ? (
              'Update Job'
            ) : (
              'Post Job'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostJob;