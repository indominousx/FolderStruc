import React from 'react'
import { useAppContext } from '../../context/AppContext'

export default function Footer() {
  const { theme } = useAppContext()
  
  return (
    <footer style={{
      padding: '2rem',
      marginTop: 'auto',
      background: theme === 'dark' ? '#1a1a1a' : '#f8f9fa',
      borderTop: '1px solid #dee2e6',
      textAlign: 'center'
    }}>
      <p style={{ margin: 0, color: theme === 'dark' ? '#5e0101ff' : '#666' }}>
        © 2025 ReactFS App. Built with React + Vite.
      </p>
    </footer>
  )
}