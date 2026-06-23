import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AuthProvider } from '../auth/AuthContext.jsx'
import { useAuth } from '../auth/useAuth.jsx'

function AuthHarness() {
  const { user, login, logout } = useAuth()
  const [email, setEmail] = useState('alice.cooper@example.com')
  const [password, setPassword] = useState('secret12')

  return (
    <div>
      <p data-testid="user-state">{user ? `${user.name} | ${user.role}` : 'signed out'}</p>
      <button type="button" onClick={() => login({ email, password })}>
        sign in
      </button>
      <button type="button" onClick={logout}>
        sign out
      </button>
      <label>
        Email
        <input value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label>
        Password
        <input value={password} onChange={(event) => setPassword(event.target.value)} />
      </label>
    </div>
  )
}

test('auth provider creates and clears a normalized demo user', async () => {
  const user = userEvent.setup()

  render(
    <AuthProvider>
      <AuthHarness />
    </AuthProvider>,
  )

  expect(screen.getByTestId('user-state')).toHaveTextContent('signed out')

  await user.click(screen.getByRole('button', { name: /sign in/i }))

  expect(screen.getByTestId('user-state')).toHaveTextContent('Alice Cooper | Admin')
  expect(JSON.parse(localStorage.getItem('modern-react-app-auth'))).toMatchObject({
    name: 'Alice Cooper',
    email: 'alice.cooper@example.com',
    role: 'Admin',
  })

  await user.click(screen.getByRole('button', { name: /sign out/i }))

  expect(screen.getByTestId('user-state')).toHaveTextContent('signed out')
  expect(localStorage.getItem('modern-react-app-auth')).toBeNull()
})