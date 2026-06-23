import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader.jsx'
import { useAppData } from '../../data/useAppData.jsx'

export default function UserDetailPage() {
  const { userId } = useParams()
  const { getUserById, bookings } = useAppData()
  const user = getUserById(userId)
  const userBookings = bookings.filter((booking) => booking.userId === userId)

  if (!user) {
    return (
      <section className="empty-state">
        <p className="eyebrow">Missing record</p>
        <h3>User not found</h3>
        <Link className="primary-button" to="/app/users">
          Back to users
        </Link>
      </section>
    )
  }

  return (
    <section className="content-stack">
      <PageHeader
        title={user.name}
        description="Inspect the user profile and related bookings."
        actionLabel="Edit user"
        actionTo={`/app/users/${user.id}/edit`}
      />

      <div className="detail-grid">
        <article className="panel-card detail-card">
          <p className="eyebrow">Profile</p>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{user.role}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{user.phone}</dd>
            </div>
            <div>
              <dt>City</dt>
              <dd>{user.city}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{user.status}</dd>
            </div>
          </dl>
        </article>

        <article className="panel-card detail-card">
          <p className="eyebrow">Related bookings</p>
          {userBookings.length ? (
            <ul className="compact-list">
              {userBookings.map((booking) => (
                <li key={booking.id}>
                  <strong>{booking.service}</strong>
                  <span>{booking.startDate} - {booking.endDate}</span>
                  <Link to={`/app/bookings/${booking.id}`}>View booking</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="page-description">No bookings recorded for this user yet.</p>
          )}
        </article>
      </div>
    </section>
  )
}
