import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import OrganizationPage from '../pages/OrganizationPage';

describe('OrganizationPage', () => {
  it('renders organization management header', () => {
    render(<OrganizationPage />);
    
    expect(screen.getByText('Organization Management')).toBeInTheDocument();
    expect(screen.getByText('Manage organizational structure and departments')).toBeInTheDocument();
  });

  it('renders search input', () => {
    render(<OrganizationPage />);
    
    const searchInput = screen.getByPlaceholderText('Search departments...');
    expect(searchInput).toBeInTheDocument();
  });

  it('renders view mode toggle buttons', () => {
    render(<OrganizationPage />);
    
    expect(screen.getByText('Tree')).toBeInTheDocument();
    expect(screen.getByText('Grid')).toBeInTheDocument();
  });

  it('renders add department button', () => {
    render(<OrganizationPage />);
    
    expect(screen.getByText('Add Department')).toBeInTheDocument();
  });

  it('shows select department message initially', () => {
    render(<OrganizationPage />);
    
    expect(screen.getByText('Select a Department')).toBeInTheDocument();
    expect(screen.getByText('Choose a department from the organization structure to view details.')).toBeInTheDocument();
  });

  it('allows switching between tree and grid view', () => {
    render(<OrganizationPage />);
    
    const gridButton = screen.getByText('Grid');
    const treeButton = screen.getByText('Tree');
    
    // Initially tree view should be active
    expect(treeButton.closest('button')).toHaveClass('bg-white');
    
    // Click grid view
    fireEvent.click(gridButton);
    expect(gridButton.closest('button')).toHaveClass('bg-white');
    
    // Click back to tree view
    fireEvent.click(treeButton);
    expect(treeButton.closest('button')).toHaveClass('bg-white');
  });

  it('updates search term when typing in search input', () => {
    render(<OrganizationPage />);
    
    const searchInput = screen.getByPlaceholderText('Search departments...');
    fireEvent.change(searchInput, { target: { value: 'IT' } });
    
    expect(searchInput.value).toBe('IT');
  });
});
