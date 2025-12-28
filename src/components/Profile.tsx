import React from 'react'
import { useAuth } from '../hooks/useAuth'

const Profile: React.FC = () => {
  const { user } = useAuth()

  return (
    <div className="profile">
      <h1>Profile</h1>
      {user && (
        <div>
          <img src={user.picture} alt={user.name} />
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      )}
    </div>
  )
}

export default Profile