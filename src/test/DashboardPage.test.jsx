import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import DashboardPage from '../pages/DashboardPage'

// Mock auth user
const mockUser = {
  name: 'Melinda Rizki Utami',
  position: 'Kepala Seksi SDMS',
  photo: 'https://ui-avatars.com/api/?name=Test+User&size=80&background=9333ea&color=ffffff&bold=true&rounded=true',
  tenure: '4 months',
  performance: 85,
  directReports: 2
}

// Mock useAuth hook
vi.mock('../context/AuthContext', async () => {
  const actual = await vi.importActual('../context/AuthContext')
  return {
    ...actual,
    useAuth: () => ({
      user: mockUser,
      logout: vi.fn(),
      isAuthenticated: true
    })
  }
})

const renderWithProviders = (ui) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {ui}
      </AuthProvider>
    </BrowserRouter>
  )
}

describe('DashboardPage', () => {
  it('renders welcome section with user info', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Welcome Back')).toBeInTheDocument()
    expect(screen.getByText('MELINDA RIZKI UTAMI')).toBeInTheDocument()
    expect(screen.getByText('Kepala Seksi SDMS')).toBeInTheDocument()
    expect(screen.getByText('4 months in current role')).toBeInTheDocument()
  })

  it('displays performance stats', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('85%')).toBeInTheDocument()
    expect(screen.getByText('My Performance')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('Team Members')).toBeInTheDocument()
  })

  it('shows announcements section', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Announcement')).toBeInTheDocument()
    expect(screen.getByText(/Talent Event 2025/)).toBeInTheDocument()
    expect(screen.getByText(/Pengisian Aspirasi Career Plan akan dibuka/)).toBeInTheDocument()
  })

  it('displays timeline section', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Timeline')).toBeInTheDocument()
    expect(screen.getByText(/Pengisian Aspirasi \(Career Plan\)/)).toBeInTheDocument()
    expect(screen.getAllByText(/Finalisasi Talent Event/)).toHaveLength(2)
  })

  it('shows guidance section', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Guidance')).toBeInTheDocument()
    expect(screen.getByText(/Panduan penggunaan Aplikasi PERMATA/)).toBeInTheDocument()
  })
})
