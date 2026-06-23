import { MemoryRouter } from 'react-router-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'

test('login redirects into the protected app shell', async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={['/app']}>
      <App />
    </MemoryRouter>,
  )

  expect(await screen.findByRole('heading', { name: /sign in to continue/i })).toBeInTheDocument()

  await user.clear(screen.getByLabelText(/email/i))
  await user.type(screen.getByLabelText(/email/i), 'demo.user@example.com')
  await user.clear(screen.getByLabelText(/password/i))
  await user.type(screen.getByLabelText(/password/i), 'secret12')
  await user.click(screen.getByRole('button', { name: /sign in/i }))

  expect(await screen.findByRole('heading', { name: /run auth, users, and bookings from one interface/i })).toBeInTheDocument()
  expect(screen.getByText('Demo User')).toBeInTheDocument()
})