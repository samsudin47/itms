import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import LoginPage from '../pages/LoginPage'

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ state: null })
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

describe('LoginPage', () => {
  it('renders login form', () => {
    renderWithProviders(<LoginPage />)
    
    expect(screen.getByText('Selamat Datang')).toBeInTheDocument()
    expect(screen.getByText('Silakan masuk dengan akun Anda')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Masukkan username Anda')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Masukkan password Anda')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /masuk/i })).toBeInTheDocument()
  })

  it('shows demo login button', () => {
    renderWithProviders(<LoginPage />)
    
    expect(screen.getByText('Demo Login sebagai Melinda Utami')).toBeInTheDocument()
  })

  it('fills form when demo login button is clicked', () => {
    renderWithProviders(<LoginPage />)
    
    const usernameInput = screen.getByPlaceholderText('Masukkan username Anda')
    const passwordInput = screen.getByPlaceholderText('Masukkan password Anda')
    const demoButton = screen.getByText('Demo Login sebagai Melinda Utami')
    
    fireEvent.click(demoButton)
    
    expect(usernameInput.value).toBe('melinda.utami')
    expect(passwordInput.value).toBe('permata123')
  })

  it('shows password when eye icon is clicked', () => {
    renderWithProviders(<LoginPage />)
    
    const passwordInput = screen.getByPlaceholderText('Masukkan password Anda')
    const eyeButton = passwordInput.parentElement.querySelector('button')
    
    expect(passwordInput.type).toBe('password')
    
    fireEvent.click(eyeButton)
    
    expect(passwordInput.type).toBe('text')
  })

  it('shows loading state when form is submitted', async () => {
    renderWithProviders(<LoginPage />)
    
    const usernameInput = screen.getByPlaceholderText('Masukkan username Anda')
    const passwordInput = screen.getByPlaceholderText('Masukkan password Anda')
    const loginButton = screen.getByRole('button', { name: /masuk/i })
    
    fireEvent.change(usernameInput, { target: { value: 'melinda.utami' } })
    fireEvent.change(passwordInput, { target: { value: 'permata123' } })
    
    fireEvent.click(loginButton)
    
    await waitFor(() => {
      expect(screen.getByText('Memproses...')).toBeInTheDocument()
    })
  })

  it('displays features on mobile', () => {
    renderWithProviders(<LoginPage />)
    
    expect(screen.getByText('Profesional')).toBeInTheDocument()
    expect(screen.getByText('Berkualitas')).toBeInTheDocument()
    expect(screen.getByText('Cepat')).toBeInTheDocument()
    expect(screen.getByText('Aman')).toBeInTheDocument()
  })

  it('displays branding elements on desktop', () => {
    renderWithProviders(<LoginPage />)
    
    expect(screen.getByText('Sistem Manajemen')).toBeInTheDocument()
    expect(screen.getByText('Talent')).toBeInTheDocument()
    expect(screen.getByText('Manajemen HRD')).toBeInTheDocument()
    expect(screen.getByText('Organisasi')).toBeInTheDocument()
    expect(screen.getByText('Pengembangan Karir')).toBeInTheDocument()
  })
})
