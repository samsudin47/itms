import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from './testUtils';
import CareerPage from '../pages/CareerPage';

describe('CareerPage', () => {
  it('renders without crashing', () => {
    renderWithProviders(<CareerPage />);
    expect(screen.getByText('Career Development')).toBeInTheDocument();
  });

  it('displays career path information', () => {
    renderWithProviders(<CareerPage />);
    expect(screen.getByText('Career Path')).toBeInTheDocument();
  });

  it('displays search functionality', () => {
    renderWithProviders(<CareerPage />);
    expect(screen.getByPlaceholderText('Search career paths...')).toBeInTheDocument();
  });

  it('displays career development sections', () => {
    renderWithProviders(<CareerPage />);
    expect(screen.getByText('Learning & Development')).toBeInTheDocument();
  });
});
