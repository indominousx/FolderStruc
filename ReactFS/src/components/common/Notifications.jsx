import React, { useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'

export default function Notifications() {
  const { notifications, removeNotification } = useAppContext()

  useEffect(() => {
    const timers = notifications.map(notification => 
      setTimeout(() => removeNotification(notification.id), 5000)
    )

    return () => timers.forEach(clearTimeout)
  }, [notifications, removeNotification])

  if (notifications.length === 0) return null

  return (
    <div style={{
      position: 'fixed',
      top: '1rem',
      right: '1rem',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    }}>
      {notifications.map(notification => (
        <div
          key={notification.id}
          style={{
            padding: '1rem',
            borderRadius: '6px',
            background: notification.type === 'error' ? '#dc3545' : 
                       notification.type === 'success' ? '#28a745' : '#007bff',
            color: 'white',
            minWidth: '300px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          <span>{notification.message}</span>
          <button
            onClick={() => removeNotification(notification.id)}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1.2rem',
              padding: '0',
              marginLeft: '1rem'
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}