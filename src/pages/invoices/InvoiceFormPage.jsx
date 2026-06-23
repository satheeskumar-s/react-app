import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader.jsx'
import { useAppData } from '../../data/useAppData.jsx'

const initialForm = {
  bookingId: '',
  invoiceNumber: '',
  issuedOn: '',
  dueOn: '',
  amount: '',
  status: 'Unpaid',
  notes: '',
}

export default function InvoiceFormPage({ mode }) {
  const { bookingId, invoiceId } = useParams()
  const navigate = useNavigate()
  const { bookings, getInvoiceById, addInvoice, updateInvoice } = useAppData()
  const selectedInvoice = mode === 'edit' ? getInvoiceById(invoiceId) : null
  const [formState, setFormState] = useState(
    selectedInvoice
      ? {
          bookingId: selectedInvoice.bookingId,
          invoiceNumber: selectedInvoice.invoiceNumber,
          issuedOn: selectedInvoice.issuedOn,
          dueOn: selectedInvoice.dueOn,
          amount: selectedInvoice.amount,
          status: selectedInvoice.status,
          notes: selectedInvoice.notes,
        }
      : {
          ...initialForm,
          bookingId: bookingId ?? bookings[0]?.id ?? '',
        },
  )

  function handleSubmit(event) {
    event.preventDefault()

    const payload = {
      ...formState,
      amount: Number(formState.amount),
    }

    if (mode === 'edit') {
      updateInvoice(invoiceId, payload)
      navigate(`/app/bookings/${payload.bookingId}`)
      return
    }

    const createdInvoice = addInvoice(payload)
    navigate(`/app/bookings/${createdInvoice.bookingId}`)
  }

  if (!bookings.length) {
    return (
      <section className="empty-state">
        <p className="eyebrow">No bookings</p>
        <h3>Create a booking before adding invoices</h3>
        <Link className="primary-button" to="/app/bookings/new">
          Add booking
        </Link>
      </section>
    )
  }

  return (
    <section className="content-stack">
      <PageHeader
        title={mode === 'edit' ? 'Edit invoice' : 'Add invoice'}
        description="Create or update an invoice tied to a booking."
      />

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="two-column-grid">
          <label>
            Booking
            <select
              value={formState.bookingId}
              onChange={(event) => setFormState({ ...formState, bookingId: event.target.value })}
              required
            >
              {bookings.map((booking) => (
                <option key={booking.id} value={booking.id}>
                  {booking.service}
                </option>
              ))}
            </select>
          </label>
          <label>
            Invoice number
            <input
              value={formState.invoiceNumber}
              onChange={(event) =>
                setFormState({ ...formState, invoiceNumber: event.target.value })
              }
              required
            />
          </label>
          <label>
            Issued on
            <input
              type="date"
              value={formState.issuedOn}
              onChange={(event) => setFormState({ ...formState, issuedOn: event.target.value })}
              required
            />
          </label>
          <label>
            Due on
            <input
              type="date"
              value={formState.dueOn}
              onChange={(event) => setFormState({ ...formState, dueOn: event.target.value })}
              required
            />
          </label>
          <label>
            Amount
            <input
              type="number"
              min="0"
              step="0.01"
              value={formState.amount}
              onChange={(event) => setFormState({ ...formState, amount: event.target.value })}
              required
            />
          </label>
          <label>
            Status
            <select
              value={formState.status}
              onChange={(event) => setFormState({ ...formState, status: event.target.value })}
            >
              <option>Unpaid</option>
              <option>Paid</option>
              <option>Overdue</option>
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
          <Link className="secondary-button" to={mode === 'edit' ? `/app/bookings/${bookingId}` : '/app/invoices'}>
            Cancel
          </Link>
          <button className="primary-button" type="submit">
            Save invoice
          </button>
        </div>
      </form>
    </section>
  )
}