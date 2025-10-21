import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import CareerPage from '../pages/CareerPage';

describe('CareerPage', () => {
  it('renders career management header', () => {
    render(<CareerPage />);
    
    expect(screen.getByText('Career Management')).toBeInTheDocument();
    expect(screen.getByText('Manage career paths, development plans, and goals')).toBeInTheDocument();
  });

  it('renders stats cards', () => {
    render(<CareerPage />);
    
    expect(screen.getByText('Active Paths')).toBeInTheDocument();
    expect(screen.getByText('In Development')).toBeInTheDocument();
    expect(screen.getByText('Goals Achieved')).toBeInTheDocument();
    expect(screen.getByText('Promotions')).toBeInTheDocument();
  });

  it('renders tab navigation', () => {
    render(<CareerPage />);
    
    expect(screen.getByText('Career Paths')).toBeInTheDocument();
    expect(screen.getByText('Development Plans')).toBeInTheDocument();
    expect(screen.getByText('Goals & Achievements')).toBeInTheDocument();
  });

  it('renders create path button', () => {
    render(<CareerPage />);
    
    expect(screen.getByText('Create Path')).toBeInTheDocument();
  });

  it('shows career paths tab by default', () => {
    render(<CareerPage />);
    
    expect(screen.getByText('Search career paths...')).toBeInTheDocument();
    expect(screen.getByText('Select a Career Path')).toBeInTheDocument();
  });

  it('allows switching between tabs', () => {
    render(<CareerPage />);
    
    // Click Development Plans tab
    const developmentTab = screen.getByText('Development Plans');
    fireEvent.click(developmentTab);
    
    expect(screen.getByText('Create and manage individual development plans for talent growth.')).toBeInTheDocument();
    
    // Click Goals & Achievements tab
    const goalsTab = screen.getByText('Goals & Achievements');
    fireEvent.click(goalsTab);
    
    expect(screen.getByText('Individual Goals & Achievements')).toBeInTheDocument();
    
    // Click back to Career Paths tab
    const pathsTab = screen.getByText('Career Paths');
    fireEvent.click(pathsTab);
    
    expect(screen.getByText('Search career paths...')).toBeInTheDocument();
  });

  it('updates search term in career paths tab', () => {
    render(<CareerPage />);
    
    const searchInput = screen.getByPlaceholderText('Search career paths...');
    fireEvent.change(searchInput, { target: { value: 'Software' } });
    
    expect(searchInput.value).toBe('Software');
  });

  it('shows development plans content when tab is active', () => {
    render(<CareerPage />);
    
    const developmentTab = screen.getByText('Development Plans');
    fireEvent.click(developmentTab);
    
    expect(screen.getByText('Development Plans')).toBeInTheDocument();
    expect(screen.getByText('Create Development Plan')).toBeInTheDocument();
  });

  it('shows goals achievements content when tab is active', () => {
    render(<CareerPage />);
    
    const goalsTab = screen.getByText('Goals & Achievements');
    fireEvent.click(goalsTab);
    
    expect(screen.getByText('Individual Goals & Achievements')).toBeInTheDocument();
    expect(screen.getByText('Set Goal')).toBeInTheDocument();
  });
});
