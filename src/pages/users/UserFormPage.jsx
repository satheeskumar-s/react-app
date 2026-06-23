import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAppData } from '../../data/useAppData.jsx'
import { PageHeader } from '../../components/PageHeader.jsx'

const initialForm = {
  name: '',
  email: '',
  role: 'Member',
  phone: '',
  status: 'Active',
  city: '',
}

export default function UserFormPage({ mode }) {
  const { userId } = useParams()
  const navigate = useNavigate()
  const { getUserById, addUser, updateUser } = useAppData()
  const selectedUser = mode === 'edit' ? getUserById(userId) : null
  const [formState, setFormState] = useState(
    selectedUser
      ? {
          name: selectedUser.name,
          email: selectedUser.email,
          role: selectedUser.role,
          phone: selectedUser.phone,
          status: selectedUser.status,
          city: selectedUser.city,
        }
      : initialForm,
  )

  function handleSubmit(event) {
    event.preventDefault()

    if (mode === 'edit') {
      updateUser(userId, formState)
      navigate(`/app/users/${userId}`)
      return
    }

    const createdUser = addUser(formState)
    navigate(`/app/users/${createdUser.id}`)
  }

  return (
    <section className="content-stack">
      <PageHeader
        title={mode === 'edit' ? 'Edit user' : 'Add user'}
        description="Create or update a user profile."
      />

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="two-column-grid">
          <label>
            Full name
            <input
              value={formState.name}
              onChange={(event) => setFormState({ ...formState, name: event.target.value })}
              required
            />
          </label>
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
            Role
            <select
              value={formState.role}
              onChange={(event) => setFormState({ ...formState, role: event.target.value })}
            >
              <option>Member</option>
              <option>Manager</option>
              <option>Analyst</option>
              <option>Support</option>
            </select>
          </label>
          <label>
            Status
            <select
              value={formState.status}
              onChange={(event) => setFormState({ ...formState, status: event.target.value })}
            >
              <option>Active</option>
              <option>Paused</option>
            </select>
          </label>
          <label>
            Phone
            <input
              value={formState.phone}
              onChange={(event) => setFormState({ ...formState, phone: event.target.value })}
            />
          </label>
          <label>
            City
            <input
              value={formState.city}
              onChange={(event) => setFormState({ ...formState, city: event.target.value })}
            />
          </label>
        </div>

        <div className="form-actions">
          <Link className="secondary-button" to="/app/users">
            Cancel
          </Link>
          <button className="primary-button" type="submit">
            Save user
          </button>
        </div>
      </form>
    </section>
  )
}
