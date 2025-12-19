import React, { createContext, useContext, useState, useEffect } from 'react'
import authService from '../services/authservice'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)

  // Initialize on app load
  useEffect(() => {
    const initializeAuth = async () => {
      const savedUser = localStorage.getItem('user')
      const token = localStorage.getItem('access_token')

      if (savedUser && token) {
        try {
          // Validate token is still valid
          const currentUser = await authService.getCurrentUser()
          if (currentUser) {
            setUser(currentUser)
            setIsLoggedIn(true)
          } else {
            // Token invalid, clear auth
            localStorage.removeItem('user')
            localStorage.removeItem('access_token')
          }
        } catch (error) {
          console.error('Auth initialization error:', error)
          localStorage.removeItem('user')
          localStorage.removeItem('access_token')
        }
      }
      setLoading(false)
    }

    initializeAuth()
  }, [])

  const login = (userData) => {
    setUser(userData)
    setIsLoggedIn(true)
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    setIsLoggedIn(false)
  }

  const updateProfile = async (displayName, bio) => {
    const updatedUser = await authService.updateProfile(displayName, bio)
    setUser(updatedUser)
    return updatedUser
  }

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isLoggedIn, 
        loading,
        login, 
        logout,
        updateProfile 
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
