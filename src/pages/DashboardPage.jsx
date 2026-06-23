import { Link } from 'react-router-dom'
import { useAppData } from '../data/useAppData.jsx'

export default function DashboardPage() {
  const { users, bookings } = useAppData()

  const confirmedBookings = bookings.filter((booking) => booking.status === 'Confirmed').length
  const activeUsers = users.filter((user) => user.status === 'Active').length

  return (
    <section className="dashboard-grid">
      <article className="hero-card">
        <p className="eyebrow">Overview</p>
        <h3>Run auth, users, and bookings from one interface</h3>
        <p>
          This app uses protected routes, localStorage persistence, and lazy-loaded screens to
          simulate a small operations dashboard.
        </p>
        <div className="metric-row">
          <span>
            <strong>{users.length}</strong>
            Users
          </span>
          <span>
            <strong>{bookings.length}</strong>
            Bookings
          </span>
          <span>
            <strong>{confirmedBookings}</strong>
            Confirmed
          </span>
          <span>
            <strong>{activeUsers}</strong>
            Active users
          </span>
        </div>
      </article>

      <article className="panel-card">
        <p className="eyebrow">Quick actions</p>
        <div className="stack-links">
          <Link className="secondary-button" to="/app/users/new">
            Add user
          </Link>
          <Link className="secondary-button" to="/app/bookings/new">
            Add booking
          </Link>
        </div>
      </article>

      <article className="panel-card">
        <p className="eyebrow">Routing examples</p>
        <ul className="feature-list">
          <li>/login for authentication</li>
          <li>/app/users for list, add, edit, and detail views</li>
          <li>/app/bookings for list, add, edit, and detail views</li>
          <li>Lazy-loaded route screens via React.lazy</li>
        </ul>
      </article>
    </section>
  )
}
