import React from "react"
import { Login } from "./Login"
import { Signup } from "./Signup"

/**
 * AuthWrapper Component
 * Receives authMode from parent (App) so other pages can switch tabs
 */
export function AuthWrapper({ 
  setCurrentSection,
  setIsLoggedIn,
  setUser,
  authMode = "login",
  setAuthMode
}) {
  return (
    <div className="auth-wrapper">
      {authMode === "login" ? (
        <Login 
          setCurrentSection={setCurrentSection}
          setIsLoggedIn={setIsLoggedIn}
          setUser={setUser}
          setAuthMode={setAuthMode}
        />
      ) : (
        <Signup 
          setCurrentSection={setCurrentSection}
          setIsLoggedIn={setIsLoggedIn}
          setUser={setUser}
          setAuthMode={setAuthMode}
        />
      )}
    </div>
  )
}
