const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

export const apiService = {
  async getUsers() {
    const response = await fetch(`${API_BASE_URL}/users`)
    if (!response.ok) throw new Error('Failed to fetch users')
    return response.json()
  },

  async getPosts() {
    const response = await fetch(`${API_BASE_URL}/posts`)
    if (!response.ok) throw new Error('Failed to fetch posts')
    return response.json()
  },

  async getComments(postId) {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`)
    if (!response.ok) throw new Error('Failed to fetch comments')
    return response.json()
  }
}

export const mockDataService = {
  getChartData() {
    return {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Sales',
          data: [12, 19, 3, 5, 2, 3],
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1
        },
        {
          label: 'Revenue',
          data: [8, 11, 13, 15, 12, 17],
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1
        }
      ]
    }
  }
}