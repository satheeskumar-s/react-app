import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader.jsx'
import { useAppData } from '../../data/useAppData.jsx'

export default function BookingsPage() {
  const { bookings, users, deleteBooking } = useAppData()

  return (
    <section className="content-stack">
      <PageHeader
        title="Bookings"
        description="Track booking details from list to detail and edit screens."
        actionLabel="Add booking"
        actionTo="/app/bookings/new"
      />

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>User</th>
              <th>Dates</th>
              <th>Guests</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => {
              const user = users.find((entry) => entry.id === booking.userId)

              return (
                <tr key={booking.id}>
                  <td>{booking.service}</td>
                  <td>{user?.name ?? 'Unknown user'}</td>
                  <td>{booking.startDate} to {booking.endDate}</td>
                  <td>{booking.guests}</td>
                  <td>
                    <span className={`status-pill ${booking.status.toLowerCase()}`}>{booking.status}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link to={`/app/bookings/${booking.id}`}>View</Link>
                      <Link to={`/app/bookings/${booking.id}/edit`}>Edit</Link>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete ${booking.service}?`)) {
                            deleteBooking(booking.id)
                          }
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
