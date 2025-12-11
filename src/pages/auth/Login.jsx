import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';
import './Login.css';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string().required('Required'),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const role = await login(values.email, values.password);
        toast.success('Login successful!');
        
        // Redirect based on user role
        if (role === 'jobseeker') {
          navigate('/jobseeker', { 
            replace: true, 
            state: { from: location.state?.from || '/' } 
          });
        } else if (role === 'recruiter') {
          navigate('/recruiter', { 
            replace: true, 
            state: { from: location.state?.from || '/' } 
          });
        } else {
          // Default redirect for unknown roles
          navigate('/', { replace: true });
        }
      } catch (error) {
        toast.error(error.message || 'Login failed');
      } finally {
        setLoading(false);
      }
    },
  });

  // Show success message if redirected from registration
  useEffect(() => {
    if (location.state?.registrationSuccess) {
      toast.success('Registration successful! Please log in.');
      // Clear the state to prevent showing the message again on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div className="login-container">
      <div className="login-header">
        <h2 className="login-title">Sign in to your account</h2>
        <p className="login-subtitle">
          Or{' '}
          <Link to="/register" className="register-link">
            create a new account
          </Link>
        </p>
      </div>

      <div className="login-form-container">
        <form onSubmit={formik.handleSubmit}>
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
              className="form-input"
            />
            {formik.touched.email && formik.errors.email ? (
              <p className="error-message">{formik.errors.email}</p>
            ) : null}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className="form-input"
            />
            {formik.touched.password && formik.errors.password ? (
              <p className="error-message">{formik.errors.password}</p>
            ) : null}
          </div>

          <div className="form-group" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                style={{ marginRight: '0.5rem' }}
              />
              <label htmlFor="remember-me" style={{ fontSize: '0.875rem' }}>
                Remember me
              </label>
            </div>

            <a href="#" style={{ fontSize: '0.875rem', color: '#4f46e5', textDecoration: 'none' }}>
              Forgot your password?
            </a>
          </div>

          <div className="form-group">
            <button
              type="submit"
              disabled={loading}
              className="submit-button"
              style={loading ? { backgroundColor: '#9ca3af', cursor: 'not-allowed' } : {}}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;