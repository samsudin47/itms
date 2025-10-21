import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from './testUtils';
import TalentPage from '../pages/TalentPage';

describe('TalentPage', () => {
  it('renders without crashing', () => {
    renderWithProviders(<TalentPage />);
    expect(screen.getByText('Talent Management')).toBeInTheDocument();
  });

  it('displays search functionality', () => {
    renderWithProviders(<TalentPage />);
    expect(screen.getByPlaceholderText('Search talents...')).toBeInTheDocument();
  });

  it('displays filter options', () => {
    renderWithProviders(<TalentPage />);
    expect(screen.getByText('All Departments')).toBeInTheDocument();
    expect(screen.getByText('All Levels')).toBeInTheDocument();
  });

  it('displays talent cards', () => {
    renderWithProviders(<TalentPage />);
    // Check if talent data is displayed
    expect(screen.getByText('Melinda Rizki Utami')).toBeInTheDocument();
    expect(screen.getByText('Ahmad Fadli')).toBeInTheDocument();
  });

  it('displays view mode toggle', () => {
    renderWithProviders(<TalentPage />);
    // Grid and list view buttons should be present
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });
});
