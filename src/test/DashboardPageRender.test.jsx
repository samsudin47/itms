import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from './testUtils';
import DashboardPage from '../pages/DashboardPage';

// Mock the AuthContext
vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    user: {
      id: 1,
      name: 'Test User',
      position: 'Test Position',
      photo: 'https://ui-avatars.com/api/?name=Test+User&size=150&background=9333ea&color=ffffff&bold=true&rounded=true',
      tenure: '6 months',
      performance: 90,
      directReports: 2,
    },
  }),
}));

describe('DashboardPage', () => {
  it('renders without crashing', () => {
    renderWithProviders(<DashboardPage />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  it('displays welcome message with user name', () => {
    renderWithProviders(<DashboardPage />);
    expect(screen.getByText('Welcome Back')).toBeInTheDocument();
    expect(screen.getByText('TEST USER')).toBeInTheDocument();
  });

  it('displays performance stats', () => {
    renderWithProviders(<DashboardPage />);
    expect(screen.getByText('My Performance')).toBeInTheDocument();
    expect(screen.getByText('90%')).toBeInTheDocument();
  });

  it('displays announcements section', () => {
    renderWithProviders(<DashboardPage />);
    expect(screen.getByText('Announcements')).toBeInTheDocument();
  });

  it('displays timeline section', () => {
    renderWithProviders(<DashboardPage />);
    expect(screen.getByText('Timeline')).toBeInTheDocument();
  });

  it('displays user avatar with fallback', () => {
    renderWithProviders(<DashboardPage />);
    const avatars = screen.getAllByAltText('Test User');
    expect(avatars.length).toBeGreaterThan(0);
  });
});
