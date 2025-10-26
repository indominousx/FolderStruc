import React, { useState, useEffect } from 'react'
import { useFetch } from '../../hooks'
import { useAppContext } from '../../context/AppContext'
import { apiService, mockDataService } from '../../services/api'
import { truncateText, formatDate } from '../../utils/helpers'
import Button from '../../components/common/Button'
import Card from '../../components/common/Card'
import SimpleChart from '../../components/charts/SimpleChart'

export default function Home() {
  const { addNotification, setUser } = useAppContext()
  const [posts, setPosts] = useState([])
  const { data: users, loading: usersLoading } = useFetch('https://jsonplaceholder.typicode.com/users')
  
  useEffect(() => {
    // Load posts when component mounts
    apiService.getPosts()
      .then(data => setPosts(data.slice(0, 5))) // Show first 5 posts
      .catch(err => addNotification('Failed to load posts', 'error'))
  }, [addNotification])

  const handleLoginUser = () => {
    if (users && users.length > 0) {
      const randomUser = users[Math.floor(Math.random() * users.length)]
      setUser(randomUser)
      addNotification(`Logged in as ${randomUser.name}`, 'success')
    }
  }

  const chartData = mockDataService.getChartData()

  return (
    <div>
      <h2>Home Dashboard</h2>
      <p>Welcome to ReactFS - demonstrating all project structure folders!</p>
      
      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', marginBottom: '2rem' }}>
        
        {/* Users Section */}
        <Card title="Users">
          {usersLoading ? (
            <p>Loading users...</p>
          ) : (
            <div>
              <p>Found {users?.length || 0} users</p>
              <Button onClick={handleLoginUser} disabled={!users?.length}>
                Login as Random User
              </Button>
            </div>
          )}
        </Card>

        {/* Chart Section */}
        <Card title="Analytics">
          <SimpleChart data={chartData} title="Sales & Revenue" />
        </Card>
      </div>

      {/* Posts Section */}
      <Card title="Recent Posts">
        {posts.length === 0 ? (
          <p>Loading posts...</p>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {posts.map(post => (
              <div key={post.id} style={{
                padding: '1rem',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                background: '#f8f9fa'
              }}>
                <h4 style={{ margin: '0 0 0.5rem 0' }}>{post.title}</h4>
                <p style={{ margin: 0, color: '#666' }}>
                  {truncateText(post.body, 120)}
                </p>
                <small style={{ color: '#999' }}>
                  Post ID: {post.id} • {formatDate(new Date())}
                </small>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
