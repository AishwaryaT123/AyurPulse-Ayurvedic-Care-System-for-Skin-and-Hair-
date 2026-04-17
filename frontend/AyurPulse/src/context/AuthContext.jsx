import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axiosConfig';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize Auth state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('access_token');
      if (token) {
        try {
          const response = await api.get('/auth/me');
          setUser(response.data);
        } catch (error) {
          console.error("Failed to load user session:", error);
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      // Create form data for login if using OAuth2PasswordRequestForm, or JSON if standard body
      // Based on typical FastAPI structure, login is usually form data or JSON.
      // requirements.md says: Body: {"email": "...", "password": "..."}
      const response = await api.post('/auth/login', { email, password });
      
      const { access_token, refresh_token } = response.data;
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      
      // Fetch user profile immediately after login
      const profileRes = await api.get('/auth/me');
      setUser(profileRes.data);
      return profileRes.data; // return user to handle redirects based on role
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const registerPatient = async (fullName, email, password) => {
    try {
      const response = await api.post('/auth/register', {
        full_name: fullName,
        email,
        password
      });
      return response.data;
    } catch (error) {
      console.error("Patient registration failed:", error);
      throw error;
    }
  };

  const registerDoctor = async (doctorData) => {
    try {
      const response = await api.post('/auth/doctor/register', doctorData);
      return response.data;
    } catch (error) {
      console.error("Doctor registration failed:", error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, registerPatient, registerDoctor }}>
      {children}
    </AuthContext.Provider>
  );
};
