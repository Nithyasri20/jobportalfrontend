import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

const Register = () => {
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const role = searchParams.get('role') || 'jobseeker';
  const from = location.state?.from?.pathname || '/';

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: role,
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Required'),
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string()
        .min(6, 'Must be at least 6 characters')
        .required('Required'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Required'),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        console.log('Submitting registration form with values:', values);
        
        const result = await register(values);
        console.log('Registration result:', result);
        
        if (result && result.success) {
          toast.success(result.message || 'Registration successful!');
          // Redirect to login page with success message
          navigate('/login', { 
            state: { 
              from: from,
              registrationSuccess: true,
              registeredEmail: values.email
            } 
          });
        } else {
          throw new Error(result?.message || 'Registration failed. Please try again.');
        }
      } catch (error) {
        console.error('Registration error:', error);
        toast.error(error.message || 'Registration failed. Please try again.');
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">
          Create a new account
        </h2>
        <p className="auth-subtitle">
          Or{' '}
          <Link to="/login" className="auth-link">
            sign in to your existing account
          </Link>
        </p>

        <form className="auth-form" onSubmit={formik.handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              className={`form-input ${formik.touched.name && formik.errors.name ? 'input-error' : ''}`}
            />
            {formik.touched.name && formik.errors.name && (
              <p className="error-message">{formik.errors.name}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className={`form-input ${formik.touched.email && formik.errors.email ? 'input-error' : ''}`}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="error-message">{formik.errors.email}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className={`form-input ${formik.touched.password && formik.errors.password ? 'input-error' : ''}`}
            />
            {formik.touched.password && formik.errors.password && (
              <p className="error-message">{formik.errors.password}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.confirmPassword}
              className={`form-input ${formik.touched.confirmPassword && formik.errors.confirmPassword ? 'input-error' : ''}`}
            />
            {formik.touched.confirmPassword && formik.errors.confirmPassword && (
              <p className="error-message">{formik.errors.confirmPassword}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              Registering as
            </label>
            <div className="role-selector">
              <label className={`role-option ${formik.values.role === 'jobseeker' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="role"
                  value="jobseeker"
                  checked={formik.values.role === 'jobseeker'}
                  onChange={formik.handleChange}
                  className="sr-only"
                />
                <span>Job Seeker</span>
              </label>
              <label className={`role-option ${formik.values.role === 'recruiter' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={formik.values.role === 'recruiter'}
                  onChange={formik.handleChange}
                  className="sr-only"
                />
                <span>Recruiter</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;