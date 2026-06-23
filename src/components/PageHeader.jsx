import { Link } from 'react-router-dom'

export function PageHeader({ title, description, actionLabel, actionTo }) {
  return (
    <div className="page-header">
      <div>
        <p className="eyebrow">Workspace</p>
        <h3>{title}</h3>
        <p className="page-description">{description}</p>
      </div>
      {actionLabel && actionTo ? (
        <Link className="primary-button" to={actionTo}>
          {actionLabel}
        </Link>
      ) : null}
    </div>
  )
}
