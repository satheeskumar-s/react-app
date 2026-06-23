import { useEffect, useMemo, useState } from 'react'
import { AppDataContext } from './appDataContextStore.jsx'

const DATA_STORAGE_KEY = 'modern-react-app-data'

const seedData = {
  users: [
    {
      id: 'u-1',
      name: 'Jordan Lee',
      email: 'jordan@example.com',
      role: 'Manager',
      phone: '+1 555-0198',
      status: 'Active',
      city: 'San Francisco',
    },
    {
      id: 'u-2',
      name: 'Priya Shah',
      email: 'priya@example.com',
      role: 'Analyst',
      phone: '+1 555-0110',
      status: 'Active',
      city: 'Austin',
    },
    {
      id: 'u-3',
      name: 'Noah Kim',
      email: 'noah@example.com',
      role: 'Support',
      phone: '+1 555-0165',
      status: 'Paused',
      city: 'Seattle',
    },
  ],
  bookings: [
    {
      id: 'b-1',
      userId: 'u-1',
      service: 'Executive Suite',
      startDate: '2026-07-03',
      endDate: '2026-07-05',
      guests: 2,
      status: 'Confirmed',
      notes: 'Early check-in requested.',
    },
    {
      id: 'b-2',
      userId: 'u-2',
      service: 'City Tour Package',
      startDate: '2026-07-11',
      endDate: '2026-07-12',
      guests: 4,
      status: 'Pending',
      notes: 'Vegetarian menu preferences noted.',
    },
  ],
  invoices: [
    {
      id: 'i-1',
      bookingId: 'b-1',
      invoiceNumber: 'INV-1001',
      issuedOn: '2026-06-23',
      dueOn: '2026-07-05',
      amount: 1290,
      status: 'Paid',
      notes: 'Settled on booking confirmation.',
    },
  ],
}

function readStoredData() {
  try {
    const rawValue = localStorage.getItem(DATA_STORAGE_KEY)
    return rawValue ? JSON.parse(rawValue) : seedData
  } catch {
    return seedData
  }
}

function createId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`
}

export function AppDataProvider({ children }) {
  const [data, setData] = useState(() => readStoredData())

  useEffect(() => {
    localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data))
  }, [data])

  const value = useMemo(
    () => ({
      users: data.users,
      bookings: data.bookings,
      invoices: data.invoices ?? [],
      getUserById: (userId) => data.users.find((user) => user.id === userId),
      getBookingById: (bookingId) => data.bookings.find((booking) => booking.id === bookingId),
      getInvoiceById: (invoiceId) =>
        (data.invoices ?? []).find((invoice) => invoice.id === invoiceId),
      getInvoicesByBookingId: (bookingId) =>
        (data.invoices ?? []).filter((invoice) => invoice.bookingId === bookingId),
      addUser: (user) => {
        const nextUser = { ...user, id: createId('u') }
        setData((current) => ({ ...current, users: [nextUser, ...current.users] }))
        return nextUser
      },
      updateUser: (userId, changes) => {
        setData((current) => ({
          ...current,
          users: current.users.map((user) =>
            user.id === userId ? { ...user, ...changes } : user,
          ),
        }))
      },
      deleteUser: (userId) => {
        setData((current) => ({
          ...current,
          users: current.users.filter((user) => user.id !== userId),
          bookings: current.bookings.filter((booking) => booking.userId !== userId),
        }))
      },
      addBooking: (booking) => {
        const nextBooking = { ...booking, id: createId('b') }
        setData((current) => ({ ...current, bookings: [nextBooking, ...current.bookings] }))
        return nextBooking
      },
      updateBooking: (bookingId, changes) => {
        setData((current) => ({
          ...current,
          bookings: current.bookings.map((booking) =>
            booking.id === bookingId ? { ...booking, ...changes } : booking,
          ),
        }))
      },
      deleteBooking: (bookingId) => {
        setData((current) => ({
          ...current,
          bookings: current.bookings.filter((booking) => booking.id !== bookingId),
          invoices: (current.invoices ?? []).filter((invoice) => invoice.bookingId !== bookingId),
        }))
      },
      addInvoice: (invoice) => {
        const nextInvoice = { ...invoice, id: createId('i') }
        setData((current) => ({
          ...current,
          invoices: [nextInvoice, ...(current.invoices ?? [])],
        }))
        return nextInvoice
      },
      updateInvoice: (invoiceId, changes) => {
        setData((current) => ({
          ...current,
          invoices: (current.invoices ?? []).map((invoice) =>
            invoice.id === invoiceId ? { ...invoice, ...changes } : invoice,
          ),
        }))
      },
      deleteInvoice: (invoiceId) => {
        setData((current) => ({
          ...current,
          invoices: (current.invoices ?? []).filter((invoice) => invoice.id !== invoiceId),
        }))
      },
    }),
    [data],
  )

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}
