import { Link } from 'react-router-dom'
import { useAppData } from '../../data/useAppData.jsx'
import { PageHeader } from '../../components/PageHeader.jsx'

export default function UsersPage() {
  const { users, deleteUser } = useAppData()

  return (
    <section className="content-stack">
      <PageHeader
        title="Users"
        description="Browse, create, edit, and inspect user records."
        actionLabel="Add user"
        actionTo="/app/users/new"
      />

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>City</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <span className={`status-pill ${user.status.toLowerCase()}`}>{user.status}</span>
                </td>
                <td>{user.city}</td>
                <td>
                  <div className="row-actions">
                    <Link to={`/app/users/${user.id}`}>View</Link>
                    <Link to={`/app/users/${user.id}/edit`}>Edit</Link>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete ${user.name}?`)) {
                          deleteUser(user.id)
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
