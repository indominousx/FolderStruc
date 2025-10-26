import React from 'react'

export default function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  ...props 
}) {
  const baseStyles = {
    border: 'none',
    borderRadius: '6px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    opacity: disabled ? 0.6 : 1
  }

  const variants = {
    primary: {
      background: '#007bff',
      color: 'white',
      ':hover': { background: '#0056b3' }
    },
    secondary: {
      background: '#6c757d',
      color: 'white',
      ':hover': { background: '#545b62' }
    },
    outline: {
      background: 'transparent',
      color: '#007bff',
      border: '1px solid #007bff',
      ':hover': { background: '#007bff', color: 'white' }
    }
  }

  const sizes = {
    small: { padding: '0.25rem 0.5rem', fontSize: '0.875rem' },
    medium: { padding: '0.5rem 1rem', fontSize: '1rem' },
    large: { padding: '0.75rem 1.5rem', fontSize: '1.125rem' }
  }

  const styles = {
    ...baseStyles,
    ...variants[variant],
    ...sizes[size]
  }

  return (
    <button
      style={styles}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}