import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from './testUtils';
import ProfilePage from '../pages/ProfilePage';

// Mock the AuthContext
vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    user: {
      id: 1,
      name: 'Test User',
      position: 'Test Position',
      email: 'test.user@permata.com',
      department: 'Test Department',
      photo: 'https://ui-avatars.com/api/?name=Test+User&size=150&background=9333ea&color=ffffff&bold=true&rounded=true',
      tenure: '6 months',
      performance: 90,
      directReports: 2,
    },
  }),
}));

describe('ProfilePage', () => {
  it('renders without crashing', () => {
    renderWithProviders(<ProfilePage />);
    expect(screen.getByText('My Profile')).toBeInTheDocument();
  });

  it('displays user information', () => {
    renderWithProviders(<ProfilePage />);
    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByText('Test Position')).toBeInTheDocument();
  });

  it('displays performance stats', () => {
    renderWithProviders(<ProfilePage />);
    expect(screen.getByText('Performance')).toBeInTheDocument();
    expect(screen.getByText('90%')).toBeInTheDocument();
  });

  it('displays edit functionality', () => {
    renderWithProviders(<ProfilePage />);
    expect(screen.getByText('Edit Profile')).toBeInTheDocument();
  });

  it('displays user avatar', () => {
    renderWithProviders(<ProfilePage />);
    const avatar = screen.getByAltText('Test User');
    expect(avatar).toBeInTheDocument();
  });
});
