import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const authService = {
  login: (email, password) => {
    return axios.post(`${API_URL}/api/auth/login`, { email, password })
  },

  signup: (userData) => {
    return axios.post(`${API_URL}/api/auth/signup`, userData)
  },

  forgotPassword: (email) => {
    return axios.post(`${API_URL}/api/auth/forgot-password`, { email })
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
}

export default authService