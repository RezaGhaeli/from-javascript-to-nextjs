import { Link, useLocation } from 'react-router'

export default function Thanks() {
  // The state passed with navigate('/thanks', { state: { name } })
  const location = useLocation()
  const name = location.state?.name

  return (
    <>
      <h1>Thank you{name ? `, ${name}` : ''}!</h1>
      <p className="lead">Your message is on its way.</p>
      <Link to="/">Back to the home page</Link>
    </>
  )
}
