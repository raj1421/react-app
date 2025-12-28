import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Navbar: React.FC = () => {
  const { login, logout, isAuthenticated, user } = useAuth()

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
      </div>
      <div className="auth-buttons">
        {isAuthenticated ? (
          <div>
            <span>Welcome, {user?.name}</span>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <button onClick={login}>Login</button>
        )}
      </div>
    </nav>
  )
}

export default Navbar