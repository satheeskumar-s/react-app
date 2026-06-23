import { useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.jsx'

export default function LoginPage() {
  const { user, login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [formState, setFormState] = useState({ email: 'demo@modernapp.dev', password: 'secret12' })

  useEffect(() => {
    if (user) {
      navigate('/app', { replace: true })
    }
  }, [navigate, user])

  if (user) {
    return <Navigate to="/app" replace />
  }

  return (
    <section className="auth-layout">
      <article className="auth-card">
        <p className="eyebrow">Authentication</p>
        <h3>Sign in to continue</h3>
        <p className="page-description">
          Use any email and a password with at least six characters. The form stores a demo user in
          local state to keep the flow self-contained.
        </p>

        <form
          className="form-grid"
          onSubmit={(event) => {
            event.preventDefault()
            login(formState)
            navigate(location.state?.from ?? '/app', { replace: true })
          }}
        >
          <label>
            Email
            <input
              type="email"
              value={formState.email}
              onChange={(event) => setFormState({ ...formState, email: event.target.value })}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={formState.password}
              onChange={(event) => setFormState({ ...formState, password: event.target.value })}
              required
              minLength={6}
            />
          </label>
          <button className="primary-button" type="submit">
            Sign in
          </button>
        </form>
      </article>
    </section>
  )
}
