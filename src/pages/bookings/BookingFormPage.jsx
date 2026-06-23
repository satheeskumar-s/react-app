import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAppData } from '../../data/useAppData.jsx'
import { PageHeader } from '../../components/PageHeader.jsx'

const initialForm = {
  userId: '',
  service: '',
  startDate: '',
  endDate: '',
  guests: 1,
  status: 'Pending',
  notes: '',
}

export default function BookingFormPage({ mode }) {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const { users, getBookingById, addBooking, updateBooking } = useAppData()
  const selectedBooking = mode === 'edit' ? getBookingById(bookingId) : null
  const [formState, setFormState] = useState(
    selectedBooking
      ? {
          userId: selectedBooking.userId,
          service: selectedBooking.service,
          startDate: selectedBooking.startDate,
          endDate: selectedBooking.endDate,
          guests: selectedBooking.guests,
          status: selectedBooking.status,
          notes: selectedBooking.notes,
        }
      : {
          ...initialForm,
          userId: users[0]?.id ?? '',
        },
  )

  function handleSubmit(event) {
    event.preventDefault()

    const payload = {
      ...formState,
      guests: Number(formState.guests),
    }

    if (mode === 'edit') {
      updateBooking(bookingId, payload)
      navigate(`/app/bookings/${bookingId}`)
      return
    }

    const createdBooking = addBooking(payload)
    navigate(`/app/bookings/${createdBooking.id}`)
  }

  if (!users.length) {
    return (
      <section className="empty-state">
        <p className="eyebrow">No users</p>
        <h3>Create at least one user first</h3>
        <Link className="primary-button" to="/app/users/new">
          Add user
        </Link>
      </section>
    )
  }

  return (
    <section className="content-stack">
      <PageHeader
        title={mode === 'edit' ? 'Edit booking' : 'Add booking'}
        description="Create or update a booking record."
      />

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="two-column-grid">
          <label>
            User
            <select
              value={formState.userId}
              onChange={(event) => setFormState({ ...formState, userId: event.target.value })}
              required
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Service
            <input
              value={formState.service}
              onChange={(event) => setFormState({ ...formState, service: event.target.value })}
              required
            />
          </label>
          <label>
            Start date
            <input
              type="date"
              value={formState.startDate}
              onChange={(event) => setFormState({ ...formState, startDate: event.target.value })}
              required
            />
          </label>
          <label>
            End date
            <input
              type="date"
              value={formState.endDate}
              onChange={(event) => setFormState({ ...formState, endDate: event.target.value })}
              required
            />
          </label>
          <label>
            Guests
            <input
              type="number"
              min="1"
              value={formState.guests}
              onChange={(event) => setFormState({ ...formState, guests: event.target.value })}
              required
            />
          </label>
          <label>
            Status
            <select
              value={formState.status}
              onChange={(event) => setFormState({ ...formState, status: event.target.value })}
            >
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Cancelled</option>
            </select>
          </label>
        </div>
        <label>
          Notes
          <textarea
            rows="4"
            value={formState.notes}
            onChange={(event) => setFormState({ ...formState, notes: event.target.value })}
          />
        </label>

        <div className="form-actions">
          <Link className="secondary-button" to="/app/bookings">
            Cancel
          </Link>
          <button className="primary-button" type="submit">
            Save booking
          </button>
        </div>
      </form>
    </section>
  )
}
