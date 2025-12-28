import { useAuth0 } from '@auth0/auth0-react'
import { useAuth as useMockAuth } from '../auth/MockAuth'

const domain = import.meta.env.VITE_AUTH0_DOMAIN
const isAuth0Configured = domain && !domain.includes('your-')

export const useAuth = () => {
  if (isAuth0Configured) {
    const auth0 = useAuth0()
    return {
      isAuthenticated: auth0.isAuthenticated,
      user: auth0.user,
      login: auth0.loginWithRedirect,
      logout: () => auth0.logout({ logoutParams: { returnTo: window.location.origin } }),
      isLoading: auth0.isLoading,
      error: auth0.error?.message
    }
  } else {
    return useMockAuth()
  }
}