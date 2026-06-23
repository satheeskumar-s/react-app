import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader.jsx'
import { useAppData } from '../../data/useAppData.jsx'

export default function InvoicesPage() {
  const { invoices, bookings, users, deleteInvoice } = useAppData()

  return (
    <section className="content-stack">
      <PageHeader
        title="Invoices"
        description="Review invoices across all bookings."
      />

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Booking</th>
              <th>User</th>
              <th>Amount</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => {
              const booking = bookings.find((entry) => entry.id === invoice.bookingId)
              const user = booking ? users.find((entry) => entry.id === booking.userId) : null

              return (
                <tr key={invoice.id}>
                  <td>{invoice.invoiceNumber}</td>
                  <td>{booking?.service ?? 'Unknown booking'}</td>
                  <td>{user?.name ?? 'Unknown user'}</td>
                  <td>${Number(invoice.amount).toLocaleString()}</td>
                  <td>
                    <span className={`status-pill ${invoice.status.toLowerCase()}`}>{invoice.status}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      {booking ? (
                        <Link to={`/app/bookings/${booking.id}`}>View booking</Link>
                      ) : null}
                      <button type="button" onClick={() => deleteInvoice(invoice.id)}>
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