import axios from "axios"

const API_BASE_URL = "http://127.0.0.1:8000"

// Create axios instance with auth header
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true
})

// Add token to all requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("access_token")
      localStorage.removeItem("user")
      window.location.href = "/?section=auth"
    }
    return Promise.reject(error)
  }
)

const authService = {
  loginWithGoogle: async (tokenId) => {
    try {
      const response = await apiClient.post("/auth/google-login", {
        id_token: tokenId
      })
      
      // Save token and user data
      localStorage.setItem("access_token", response.data.access_token)
      localStorage.setItem("user", JSON.stringify({
        email: response.data.email,
        name: response.data.name,
        picture: response.data.picture,
        bio: response.data.bio
      }))
      
      return response.data
    } catch (error) {
      console.error("Login error:", error)
      throw error
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await apiClient.get("/auth/profile")
      return response.data
    } catch (error) {
      console.error("Get user error:", error)
      return null
    }
  },

  logout: async () => {
    try {
      await apiClient.post("/auth/logout")
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      localStorage.removeItem("access_token")
      localStorage.removeItem("user")
    }
  },

  updateProfile: async (displayName, bio) => {
    try {
      const response = await apiClient.put("/auth/profile", {
        display_name: displayName,
        bio: bio
      })
      localStorage.setItem("user", JSON.stringify(response.data))
      return response.data
    } catch (error) {
      console.error("Update profile error:", error)
      throw error
    }
  }
}

export default authService
