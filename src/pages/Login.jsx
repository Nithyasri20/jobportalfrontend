import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Check for redirect URL in location state
  const from = location.state?.from?.pathname || '/';
  const redirectTo = location.state?.redirectTo || from;
  const message = location.state?.message;

  // Show message if it exists
  useEffect(() => {
    if (message) {
      toast(message);
    }
  }, [message]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await axios.post('https://jobportalbackend-pwzg.onrender.com/api/auth/login', { email, password });
      const { token, user } = res.data;

      // Store user data and token
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      // Check for pending application
      const pendingApp = localStorage.getItem('pendingApplication');
      
      if (pendingApp) {
        // If we have a pending application, redirect back to the application page
        const appData = JSON.parse(pendingApp);
        navigate(`/jobs/${appData.jobId}/apply`);
      } else {
        // Otherwise, redirect based on user role or from URL
        if (user.role === 'jobseeker') {
          navigate(redirectTo || '/jobseeker/dashboard');
        } else if (user.role === 'recruiter') {
          navigate(redirectTo || '/recruiter/dashboard');
        } else {
          navigate(redirectTo || '/');
        }
      }
      
      toast.success('Login successful!');
    } catch (err) {
      console.error('Login error:', err.response?.data || err.message);
      const errorMessage = err.response?.data?.message || 'Login failed. Please check your credentials.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required /><br />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
