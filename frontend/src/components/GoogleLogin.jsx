import { createContext, useContext, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { GoogleOAuthProvider, useGoogleLogin, useGoogleOAuth } from '@react-oauth/google'
import { signInSucceeded } from '../stores/authSlice.js'
import AuthService from '../services/authService.js'

const GoogleAuthConfigContext = createContext({ clientId: '', configError: '' })

export const GoogleOAuthAppProvider = ({ children }) => {
  const [clientId, setClientId] = useState('')
  const [configError, setConfigError] = useState('')

  useEffect(() => {
    let active = true

    AuthService.getGoogleClientId()
      .then((configuredClientId) => {
        if (typeof configuredClientId !== 'string' || !configuredClientId.trim()) {
          throw new Error('The backend did not return a Google OAuth client ID.')
        }
        if (active) setClientId(configuredClientId)
      })
      .catch((error) => {
        if (active) {
          setConfigError(error.response?.data?.message || error.message || 'Unable to load Google sign-in configuration.')
        }
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <GoogleAuthConfigContext.Provider value={{ clientId, configError }}>
      <GoogleOAuthProvider clientId={clientId}>{children}</GoogleOAuthProvider>
    </GoogleAuthConfigContext.Provider>
  )
}

const GoogleLoginReady = () => {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const { scriptLoadedSuccessfully } = useGoogleOAuth()
  const [error, setError] = useState('')

  const login = useGoogleLogin({
    flow: 'auth-code',
    scope: 'openid email profile https://www.googleapis.com/auth/drive.file',
    onSuccess: async ({ code }) => {
      setError('')

      try {
        const result = await AuthService.login(code)
        dispatch(signInSucceeded(result))
      } catch (signInError) {
        setError(signInError instanceof Error ? signInError.message : 'Google sign-in failed')
      }
    },
    onError: () => setError('Google sign-in failed'),
  })

  return (
    <>
      <button
        className='border-black-2'
        type="button"
        disabled={!scriptLoadedSuccessfully}
        onClick={() => login()}
      >
        Sign in
      </button>
      {user && <p>Signed in as {user.email}</p>}
      {error && <p role="alert">{error}</p>}
    </>
  )
}

export const GoogleLoginButton = () => {
  const { clientId, configError } = useContext(GoogleAuthConfigContext)

  if (!clientId) {
    return (
      <>
        <button className='border-black-2' type="button" disabled>
          {configError ? 'Sign-in unavailable' : 'Loading Google sign-in...'}
        </button>
        {configError && <p role="alert">{configError}</p>}
      </>
    )
  }

  return <GoogleLoginReady />
}

const GoogleLoginPage = () => {
  return <GoogleLoginButton />
}

export default GoogleLoginPage