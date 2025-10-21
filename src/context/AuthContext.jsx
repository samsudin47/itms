import React, { createContext, useContext, useState, useEffect } from 'react';
import { users } from '../data/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('permata_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password, rememberMe = false) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = users[username];
    if (foundUser && foundUser.password === password) {
      const userInfo = {
        id: foundUser.id,
        username: foundUser.username,
        name: foundUser.name,
        email: foundUser.email,
        position: foundUser.position,
        department: foundUser.department,
        photo: foundUser.photo,
        tenure: foundUser.tenure,
        level: foundUser.level,
        directReports: foundUser.directReports,
        skills: foundUser.skills,
        performance: foundUser.performance,
        careerPath: foundUser.careerPath
      };
      
      setUser(userInfo);
      
      if (rememberMe) {
        localStorage.setItem('permata_user', JSON.stringify(userInfo));
      }
      
      return { success: true, user: userInfo };
    } else {
      return { success: false, error: 'Username atau password salah' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('permata_user');
    // Optional: Clear other app-specific storage
    localStorage.removeItem('permata_preferences');
    // Force reload to clear any cached state
    window.location.href = '/login';
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthContext };
