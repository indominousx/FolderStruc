import React from 'react'

export default function Card({ title, children, className = '', ...props }) {
  return (
    <div
      style={{
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        ...props.style
      }}
      className={className}
      {...props}
    >
      {title && (
        <div style={{
          padding: '1rem',
          borderBottom: '1px solid #e9ecef',
          background: '#f8f9fa'
        }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem' }}>{title}</h3>
        </div>
      )}
      <div style={{ padding: '1rem' }}>
        {children}
      </div>
    </div>
  )
}