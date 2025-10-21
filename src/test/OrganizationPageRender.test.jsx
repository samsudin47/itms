import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from './testUtils';
import OrganizationPage from '../pages/OrganizationPage';

describe('OrganizationPage', () => {
  it('renders without crashing', () => {
    renderWithProviders(<OrganizationPage />);
    expect(screen.getByText('Organization Structure')).toBeInTheDocument();
  });

  it('displays search functionality', () => {
    renderWithProviders(<OrganizationPage />);
    expect(screen.getByPlaceholderText('Search departments...')).toBeInTheDocument();
  });

  it('displays organization statistics', () => {
    renderWithProviders(<OrganizationPage />);
    expect(screen.getByText('Total Employees')).toBeInTheDocument();
    expect(screen.getByText('Departments')).toBeInTheDocument();
  });

  it('displays department information', () => {
    renderWithProviders(<OrganizationPage />);
    // Check if SDMS department is displayed
    expect(screen.getByText('SDMS')).toBeInTheDocument();
  });
});
