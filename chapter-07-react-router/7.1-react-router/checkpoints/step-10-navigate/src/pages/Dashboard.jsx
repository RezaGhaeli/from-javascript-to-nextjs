import { NavLink, Outlet } from 'react-router'

export default function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      {/* Relative links: "stats" means /dashboard/stats from here */}
      <nav className="subnav">
        <NavLink to="." end>Overview</NavLink>
        <NavLink to="stats">Stats</NavLink>
        <NavLink to="settings">Settings</NavLink>
      </nav>

      {/* The matching child route (Overview, Stats or Settings) renders here */}
      <Outlet />
    </>
  )
}
