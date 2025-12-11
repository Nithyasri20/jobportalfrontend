// client/src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Clear any existing auth state to ensure fresh start
    const clearAuthState = () => {
      setUser(null);
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    };
    
    // For development: Always clear auth state on initial load
    // In production, you might want to verify the token first
    clearAuthState();
    setLoading(false);
    
    // If you want to implement token verification later, you can use this commented code:
    /*
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (userData && token) {
      try {
        // Here you would verify the token with your backend
        // For now, we'll just clear the auth state
        clearAuthState();
      } catch (error) {
        console.error('Error verifying token:', error);
        clearAuthState();
      }
    }
    setLoading(false);
    */
  }, []);

  const API_BASE_URL = '/api';

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        mode: 'cors',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Login failed');
      }

      const data = await response.json();
      setUser(data);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      return data.role;
    } catch (error) {
      console.error('Login error:', error);
      throw new Error(error.message || 'Failed to login. Please try again.');
    }
  };

  const register = async (userData) => {
    try {
      console.log('Sending registration request with data:', userData);
      
      // Ensure all required fields are present
      const payload = {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: userData.role || 'jobseeker' // Default role if not provided
      };
      
      console.log('Sending payload:', JSON.stringify(payload, null, 2));
      
      const url = `${API_BASE_URL}/auth/register`;
      console.log('Sending request to:', url);
      const response = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(payload),
      }).catch(error => {
        console.error('Network error:', error);
        throw new Error('Network error: ' + error.message);
      });
      
      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      console.log('Registration response status:', response.status);
      
      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
          console.error('Registration error response:', errorData);
        } catch (e) {
          console.error('Failed to parse error response:', e);
          errorData = { message: 'Registration failed with status: ' + response.status };
        }
        throw new Error(errorData.message || 'Registration failed');
      }

      // Handle successful registration response
      const data = await response.json();
      console.log('Registration successful, response data:', data);
      
      // Clear any existing auth state
      setUser(null);
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      
      // Return success response with the message from server or default message
      return { 
        success: true, 
        message: data.message || 'Registration successful! Please login.'
      };
    } catch (error) {
      console.error('Registration error:', error);
      throw new Error(error.message || 'Failed to register. Please try again.');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Remove the navigation from here
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      register, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};