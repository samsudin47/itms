import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';

// Test wrapper component that provides all necessary context
export const TestWrapper = ({ children }) => {
  return (
    <BrowserRouter>
      <AuthProvider>
        {children}
      </AuthProvider>
    </BrowserRouter>
  );
};

// Custom render function that includes providers
export const renderWithProviders = (ui, options = {}) => {
  return render(ui, {
    wrapper: TestWrapper,
    ...options,
  });
};

// Mock user for testing
export const mockUser = {
  id: 1,
  username: 'test.user',
  name: 'Test User',
  email: 'test.user@permata.com',
  position: 'Test Position',
  department: 'Test Department',
  photo: 'https://ui-avatars.com/api/?name=Test+User&size=150&background=9333ea&color=ffffff&bold=true&rounded=true',
  tenure: '6 months',
  level: 'Senior',
  directReports: 2,
  performance: 90,
};

export default { TestWrapper, renderWithProviders, mockUser };
