import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Notifications from '../common/Notifications'
import { useAppContext } from '../../context/AppContext'

export default function Layout() {
  const { theme } = useAppContext()
  
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: theme === 'dark' ? '#2d2d2d' : 'white',
      color: theme === 'dark' ? '#fff' : '#333'
    }}>
      <Header />
      <Notifications />
      <main style={{ flex: 1, padding: '2rem' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}