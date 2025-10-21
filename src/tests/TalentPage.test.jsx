import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TalentPage from '../pages/TalentPage';

describe('TalentPage', () => {
  it('renders talent management header', () => {
    render(<TalentPage />);
    
    expect(screen.getByText('Talent Management')).toBeInTheDocument();
    expect(screen.getByText('Manage talent profiles, performance, and development')).toBeInTheDocument();
  });

  it('renders stats cards', () => {
    render(<TalentPage />);
    
    expect(screen.getByText('Total Talents')).toBeInTheDocument();
    expect(screen.getByText('High Performers')).toBeInTheDocument();
    expect(screen.getByText('Avg Performance')).toBeInTheDocument();
    expect(screen.getByText('New This Month')).toBeInTheDocument();
  });

  it('renders search and filter controls', () => {
    render(<TalentPage />);
    
    expect(screen.getByPlaceholderText('Search talents...')).toBeInTheDocument();
    expect(screen.getByText('All Departments')).toBeInTheDocument();
    expect(screen.getByText('All Levels')).toBeInTheDocument();
    expect(screen.getByText('More Filters')).toBeInTheDocument();
  });

  it('renders view mode toggle', () => {
    render(<TalentPage />);
    
    const gridButton = screen.getByRole('button', { name: /grid/i });
    const listButton = screen.getByRole('button', { name: /list/i });
    
    expect(gridButton).toBeInTheDocument();
    expect(listButton).toBeInTheDocument();
  });

  it('renders add talent button', () => {
    render(<TalentPage />);
    
    expect(screen.getByText('Add Talent')).toBeInTheDocument();
  });

  it('shows select talent message initially', () => {
    render(<TalentPage />);
    
    expect(screen.getByText('Select a Talent')).toBeInTheDocument();
    expect(screen.getByText('Choose a talent from the list to view detailed information.')).toBeInTheDocument();
  });

  it('allows switching between grid and list view', () => {
    render(<TalentPage />);
    
    const gridButton = screen.getByRole('button', { name: /grid/i });
    const listButton = screen.getByRole('button', { name: /list/i });
    
    // Initially grid view should be active
    expect(gridButton).toHaveClass('bg-white');
    
    // Click list view
    fireEvent.click(listButton);
    expect(listButton).toHaveClass('bg-white');
    
    // Click back to grid view
    fireEvent.click(gridButton);
    expect(gridButton).toHaveClass('bg-white');
  });

  it('updates search term when typing in search input', () => {
    render(<TalentPage />);
    
    const searchInput = screen.getByPlaceholderText('Search talents...');
    fireEvent.change(searchInput, { target: { value: 'John' } });
    
    expect(searchInput.value).toBe('John');
  });

  it('allows filtering by department', () => {
    render(<TalentPage />);
    
    const departmentSelect = screen.getByDisplayValue('All Departments');
    fireEvent.change(departmentSelect, { target: { value: 'IT' } });
    
    expect(departmentSelect.value).toBe('IT');
  });

  it('allows filtering by level', () => {
    render(<TalentPage />);
    
    const levelSelect = screen.getByDisplayValue('All Levels');
    fireEvent.change(levelSelect, { target: { value: 'Senior' } });
    
    expect(levelSelect.value).toBe('Senior');
  });
});
