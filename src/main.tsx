import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Auth0Provider } from '@auth0/auth0-react'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { MockAuthProvider } from './auth/MockAuth.tsx'

const domain = import.meta.env.VITE_AUTH0_DOMAIN

const isAuth0Configured = domain && !domain.includes('your-')

const AppWrapper = () => (
  <BrowserRouter>
    {isAuth0Configured ? (
      <Auth0Provider
        domain={domain}
        clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
        authorizationParams={{
          redirect_uri: window.location.origin,
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        }}
      >
        <App />
      </Auth0Provider>
    ) : (
      <MockAuthProvider>
        <App />
      </MockAuthProvider>
    )}
  </BrowserRouter>
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppWrapper />
  </StrictMode>,
)
