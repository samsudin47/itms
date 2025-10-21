import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SimpleTest = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleDemoLogin = async () => {
    const result = await login('melinda.utami', 'permata123', true);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Test Page</h1>
        <p className="text-gray-600 mb-4">This is a simple test page to verify the app is working.</p>
        <div className="space-y-3">
          <a href="/login" className="block text-blue-600 hover:text-blue-800">Go to Login Page</a>
          <button 
            onClick={handleDemoLogin}
            className="block w-full bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors"
          >
            Demo Login (Auto)
          </button>
          <a href="/dashboard" className="block text-green-600 hover:text-green-800">Go to Dashboard (Direct)</a>
        </div>
      </div>
    </div>
  );
};

export default SimpleTest;
