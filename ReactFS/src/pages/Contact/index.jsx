import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import { useLocalStorage } from '../../hooks'
import { mockDataService } from '../../services/api'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import SimpleChart from '../../components/charts/SimpleChart'

export default function Contact() {
  const { addNotification } = useAppContext()
  const [contacts, setContacts] = useLocalStorage('contacts', [])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.message) {
      addNotification('Please fill in all fields', 'error')
      return
    }

    const newContact = {
      ...formData,
      id: Date.now(),
      timestamp: new Date().toISOString()
    }

    setContacts([...contacts, newContact])
    setFormData({ name: '', email: '', message: '' })
    addNotification('Contact form submitted successfully!', 'success')
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const clearContacts = () => {
    setContacts([])
    addNotification('Contact history cleared', 'info')
  }

  // Generate chart data based on contact history
  const contactChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Messages Received',
        data: [5, 8, 12, 7, 15, 9],
        backgroundColor: 'rgba(40, 167, 69, 0.2)',
        borderColor: 'rgba(40, 167, 69, 1)',
        borderWidth: 1
      },
      {
        label: 'Responses Sent',
        data: [4, 7, 11, 6, 13, 8],
        backgroundColor: 'rgba(0, 123, 255, 0.2)',
        borderColor: 'rgba(0, 123, 255, 1)',
        borderWidth: 1
      }
    ]
  }

  return (
    <div>
      <h2>Contact Us</h2>
      
      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1fr 1fr' }}>
        
        <Card title="Send Message">
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ccc',
                  borderRadius: '4px'
                }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ccc',
                  borderRadius: '4px'
                }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Message:</label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  resize: 'vertical'
                }}
              />
            </div>
            
            <Button type="submit">Send Message</Button>
          </form>
        </Card>

        <Card title={`Contact History (${contacts.length})`}>
          {contacts.length === 0 ? (
            <p>No contacts yet. Submit the form to see them here!</p>
          ) : (
            <div>
              <div style={{ marginBottom: '1rem' }}>
                <Button 
                  variant="outline" 
                  size="small" 
                  onClick={clearContacts}
                >
                  Clear History
                </Button>
              </div>
              
              <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {contacts.slice(-5).reverse().map(contact => (
                  <div key={contact.id} style={{
                    padding: '1rem',
                    border: '1px solid #dee2e6',
                    borderRadius: '4px',
                    marginBottom: '1rem',
                    background: '#f8f9fa'
                  }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>{contact.name}</h4>
                    <p style={{ margin: '0 0 0.5rem 0', color: '#666' }}>{contact.email}</p>
                    <p style={{ margin: '0 0 0.5rem 0' }}>{contact.message}</p>
                    <small style={{ color: '#999' }}>
                      {new Date(contact.timestamp).toLocaleString()}
                    </small>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Chart section below the form and history */}
      <div style={{ marginTop: '2rem' }}>
        <Card title="Contact Analytics">
          <SimpleChart data={contactChartData} title="Monthly Contact Statistics" />
        </Card>
      </div>
    </div>
  )
}
