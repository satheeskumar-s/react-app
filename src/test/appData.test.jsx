import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppDataProvider } from '../data/AppDataContext.jsx'
import { useAppData } from '../data/useAppData.jsx'

function AppDataHarness() {
  const { users, addUser, deleteUser } = useAppData()

  return (
    <div>
      <p data-testid="user-count">{users.length}</p>
      <button
        type="button"
        onClick={() =>
          addUser({
            name: 'Maya Ortiz',
            email: 'maya@example.com',
            role: 'Coordinator',
            phone: '+1 555-0144',
            status: 'Active',
            city: 'Denver',
          })
        }
      >
        add user
      </button>
      <button type="button" onClick={() => deleteUser('u-1')}>
        remove first user
      </button>
    </div>
  )
}

test('app data provider adds and deletes records in memory and storage', async () => {
  const user = userEvent.setup()

  render(
    <AppDataProvider>
      <AppDataHarness />
    </AppDataProvider>,
  )

  expect(screen.getByTestId('user-count')).toHaveTextContent('3')

  await user.click(screen.getByRole('button', { name: /add user/i }))
  expect(screen.getByTestId('user-count')).toHaveTextContent('4')

  await user.click(screen.getByRole('button', { name: /remove first user/i }))
  expect(screen.getByTestId('user-count')).toHaveTextContent('3')

  const storedData = JSON.parse(localStorage.getItem('modern-react-app-data'))
  expect(storedData.users).toHaveLength(3)
  expect(storedData.users.some((entry) => entry.id === 'u-1')).toBe(false)
})