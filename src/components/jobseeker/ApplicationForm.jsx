import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import './ApplicationForm.css';

const ApplicationForm = ({ jobId, jobTitle, companyName, onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    coverLetter: '',
    resume: null,
    resumeName: 'No file chosen'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file type (only allow PDF, DOC, DOCX)
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(file.type)) {
        toast.error('Please upload a valid resume (PDF or DOC/DOCX)');
        return;
      }
      
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size should be less than 5MB');
        return;
      }
      
      setFormData(prev => ({
        ...prev,
        resume: file,
        resumeName: file.name
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!jobId) {
      toast.error('Job ID is missing');
      return;
    }
    
    if (!formData.fullName || !formData.email || !formData.phone || !formData.coverLetter || !formData.resume) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[0-9\-\+\s]{10,20}$/;
    if (!phoneRegex.test(formData.phone)) {
      toast.error('Please enter a valid phone number');
      return;
    }
    
    try {
      setIsSubmitting(true);
      await onSubmit(formData);
    } catch (error) {
      // Error is handled by the parent component
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="application-form-container">
      <div className="application-form-header">
        <h2>Application Details</h2>
        <p>Please fill in your details to apply for this position</p>
      </div>
      
      <form onSubmit={handleSubmit} className="application-form">
        <div className="form-group">
          <label htmlFor="fullName">Full Name <span className="required">*</span></label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            disabled={isSubmitting}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email <span className="required">*</span></label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            disabled={isSubmitting}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="phone">Phone Number <span className="required">*</span></label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (123) 456-7890"
            disabled={isSubmitting}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="coverLetter">Cover Letter <span className="required">*</span></label>
          <textarea
            id="coverLetter"
            name="coverLetter"
            value={formData.coverLetter}
            onChange={handleChange}
            placeholder="Tell us why you're the perfect candidate for this position..."
            rows="5"
            disabled={isSubmitting}
            required
          ></textarea>
        </div>
        
        <div className="form-group file-upload">
          <label>Resume <span className="required">*</span></label>
          <div className="file-upload-container">
            <input
              type="file"
              id="resume"
              name="resume"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              disabled={isSubmitting}
              className="file-input"
              required
            />
            <label htmlFor="resume" className="file-upload-label">
              <i className="fas fa-upload"></i>
              <span>{formData.resumeName}</span>
            </label>
            {formData.resume && (
              <div className="file-info">
                <i className="fas fa-file-alt"></i>
                <span>{formData.resumeName}</span>
                <button 
                  type="button"
                  className="remove-file"
                  onClick={() => setFormData(prev => ({ ...prev, resume: null, resumeName: 'No file chosen' }))}
                  disabled={isSubmitting}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            )}
          </div>
          <p className="file-hint">Accepted file types: PDF, DOC, DOCX (max 5MB)</p>
        </div>
        
        <div className="form-actions">
          <Link
            to={`/jobs/${jobId}`}
            className="cancel-button"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                Submitting...
              </>
            ) : 'Submit Application'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;
