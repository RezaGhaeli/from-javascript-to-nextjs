'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';
import { supabase } from '@/lib/supabaseClient';

export default function Navbar() {
  const { user } = useAuth();
  const router = useRouter();

  async function handleLogOut() {
    await supabase.auth.signOut();
    router.push('/login');
  }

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
      <div className="ms-auto">
        {user ? (
          <>
            <span className="navbar-text me-3">{user.email}</span>
            <button className="btn btn-sm btn-outline-light" onClick={handleLogOut}>
              Log out
            </button>
          </>
        ) : (
          <Link href="/login" className="btn btn-sm btn-outline-light">Log in</Link>
        )}
      </div>
    </nav>
  );
}
