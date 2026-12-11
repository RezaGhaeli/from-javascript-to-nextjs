import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <Link href="/" className="navbar-brand">
        Todo List Maker
      </Link>
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link href="/" className="nav-link">Tasks</Link>
        </li>
        <li className="nav-item">
          <Link href="/create" className="nav-link">Add a Task</Link>
        </li>
        <li className="nav-item">
          <Link href="/about" className="nav-link">About</Link>
        </li>
      </ul>
    </nav>
  );
}
