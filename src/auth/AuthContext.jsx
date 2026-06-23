import { useEffect, useMemo, useState } from 'react'
import { AuthContext } from './authContextStore.jsx'

const AUTH_STORAGE_KEY = 'modern-react-app-auth'

function readStoredAuth() {
  try {
    const rawValue = localStorage.getItem(AUTH_STORAGE_KEY)
    return rawValue ? JSON.parse(rawValue) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredAuth())

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [user])

  const value = useMemo(
    () => ({
      user,
      login: ({ email, password }) => {
        const name = email.split('@')[0].replace(/[._-]/g, ' ')
        setUser({
          id: `user-${Date.now()}`,
          name: name
            .split(' ')
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
            .join(' '),
          email,
          role: password.length >= 6 ? 'Admin' : 'Member',
        })
      },
      logout: () => {
        localStorage.removeItem(AUTH_STORAGE_KEY)
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
