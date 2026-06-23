import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader.jsx'
import { useAppData } from '../../data/useAppData.jsx'

export default function BookingDetailPage() {
  const { bookingId } = useParams()
  const { getBookingById, getUserById, getInvoicesByBookingId } = useAppData()
  const booking = getBookingById(bookingId)
  const user = booking ? getUserById(booking.userId) : null
  const invoices = booking ? getInvoicesByBookingId(booking.id) : []

  if (!booking) {
    return (
      <section className="empty-state">
        <p className="eyebrow">Missing record</p>
        <h3>Booking not found</h3>
        <Link className="primary-button" to="/app/bookings">
          Back to bookings
        </Link>
      </section>
    )
  }

  return (
    <section className="content-stack">
      <PageHeader
        title={booking.service}
        description="Inspect the booking record and jump back to its owner."
        actionLabel="Edit booking"
        actionTo={`/app/bookings/${booking.id}/edit`}
      />

      <div className="detail-grid">
        <article className="panel-card detail-card">
          <p className="eyebrow">Booking details</p>
          <dl>
            <div>
              <dt>User</dt>
              <dd>{user?.name ?? 'Unknown user'}</dd>
            </div>
            <div>
              <dt>Dates</dt>
              <dd>{booking.startDate} to {booking.endDate}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{booking.guests}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{booking.status}</dd>
            </div>
            <div>
              <dt>Notes</dt>
              <dd>{booking.notes || 'No notes provided.'}</dd>
            </div>
          </dl>
        </article>

        <article className="panel-card detail-card">
          <p className="eyebrow">Owner</p>
          {user ? (
            <>
              <strong>{user.name}</strong>
              <p className="page-description">{user.email}</p>
              <Link className="secondary-button" to={`/app/users/${user.id}`}>
                View user
              </Link>
            </>
          ) : (
            <p className="page-description">The linked user was not found.</p>
          )}
        </article>

        <article className="panel-card detail-card">
          <p className="eyebrow">Invoices</p>
          {invoices.length ? (
            <ul className="compact-list">
              {invoices.map((invoice) => (
                <li key={invoice.id}>
                  <strong>{invoice.invoiceNumber}</strong>
                  <span>
                    ${Number(invoice.amount).toLocaleString()} • {invoice.status}
                  </span>
                  <div className="row-actions">
                    <Link to={`/app/bookings/${booking.id}/invoice/${invoice.id}/edit`}>
                      Edit invoice
                    </Link>
                    <Link to="/app/invoices">All invoices</Link>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <p className="page-description">No invoice has been attached to this booking yet.</p>
              <Link className="primary-button" to={`/app/bookings/${booking.id}/invoice/new`}>
                Add invoice
              </Link>
            </>
          )}
          {invoices.length ? (
            <Link className="secondary-button" to={`/app/bookings/${booking.id}/invoice/new`}>
              Add another invoice
            </Link>
          ) : null}
        </article>
      </div>
    </section>
  )
}
