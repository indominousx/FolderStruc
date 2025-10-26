import React from 'react'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import { useAppContext } from '../../context/AppContext'

export default function About() {
  const { addNotification } = useAppContext()

  const handleShowInfo = () => {
    addNotification('This project demonstrates React folder structure!', 'info')
  }

  return (
    <div>
      <h2>About ReactFS</h2>
      
      <Card title="Project Structure">
        <p>This project demonstrates a complete React application structure using:</p>
        <ul style={{ paddingLeft: '1.5rem' }}>
          <li><strong>assets/</strong> - Images and styles</li>
          <li><strong>components/</strong> - Reusable UI components (common, layout, charts)</li>
          <li><strong>pages/</strong> - Route-based page components</li>
          <li><strong>context/</strong> - React Context for global state</li>
          <li><strong>hooks/</strong> - Custom React hooks</li>
          <li><strong>utils/</strong> - Helper functions</li>
          <li><strong>services/</strong> - API calls and data services</li>
          <li><strong>routes/</strong> - Route configuration</li>
        </ul>
      </Card>

      <Card title="Technologies Used" style={{ marginTop: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div>
            <h4>Frontend</h4>
            <ul>
              <li>React 18</li>
              <li>React Router v6</li>
              <li>Vite</li>
            </ul>
          </div>
          <div>
            <h4>Features</h4>
            <ul>
              <li>Theme switching</li>
              <li>Notifications</li>
              <li>API integration</li>
              <li>Custom hooks</li>
            </ul>
          </div>
        </div>
        
        <Button onClick={handleShowInfo} style={{ marginTop: '1rem' }}>
          Show Info Notification
        </Button>
      </Card>
    </div>
  )
}
