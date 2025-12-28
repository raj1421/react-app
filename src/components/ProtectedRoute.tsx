import React from 'react'
import { useAuth } from '../hooks/useAuth'

interface ProtectedRouteProps {
  component: React.ComponentType
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ component: Component }) => {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <div>Please log in to access this page.</div>
  }

  return <Component />
}

export default ProtectedRoute