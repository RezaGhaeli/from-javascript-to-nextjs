import { Link } from 'react-router'

export default function NoPage() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p className="lead">There is no page at this address.</p>
      <Link to="/">Back to the home page</Link>
    </div>
  )
}
