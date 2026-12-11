'use client';

import Link from 'next/link';
import { useAuth } from './AuthProvider';

// Shows its children only to a logged-in user
export default function RequireLogin({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Checking who you are...</p>;
  }
  if (!user) {
    return (
      <div className="alert alert-warning">
        Please <Link href="/login">log in</Link> to see your tasks.
      </div>
    );
  }
  return children;
}
