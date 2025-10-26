import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

export default function Header() {
  const { theme, setTheme, user } = useAppContext()
  const location = useLocation()

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname.startsWith(path)) return true
    return false
  }

  return (
    <header style={{
      padding: '1rem 2rem',
      background: theme === 'dark' ? '#1a1a1a' : '#f8f9fa',
      borderBottom: '1px solid #dee2e6',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>ReactFS</h1>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <Link 
            to="/" 
            style={{
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              backgroundColor: isActive('/') ? '#007bff' : 'transparent',
              color: isActive('/') ? 'white' : 'inherit'
            }}
          >
            Home
          </Link>
          <Link 
            to="/about"
            style={{
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              backgroundColor: isActive('/about') ? '#007bff' : 'transparent',
              color: isActive('/about') ? 'white' : 'inherit'
            }}
          >
            About
          </Link>
          <Link 
            to="/contact"
            style={{
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              backgroundColor: isActive('/contact') ? '#007bff' : 'transparent',
              color: isActive('/contact') ? 'white' : 'inherit'
            }}
          >
            Contact
          </Link>
        </nav>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {user && <span>Welcome, {user.name}!</span>}
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          style={{
            padding: '0.5rem 1rem',
            border: '1px solid #ccc',
            borderRadius: '4px',
            background: 'white',
            cursor: 'pointer'
          }}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  )
}