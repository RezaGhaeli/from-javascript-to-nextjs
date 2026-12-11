'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import authFetch from '@/lib/authFetch';

export default function CreateTask() {
  const [activity, setActivity] = useState('');
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    await authFetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ activity }),
    });
    router.push('/'); // back to the list
  }

  return (
    <>
      <h1>Create New Task</h1>
      <form onSubmit={handleSubmit} className="card card-body shadow-sm">
        <label htmlFor="activity" className="form-label">New task</label>
        <input
          id="activity"
          className="form-control mb-3"
          required
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Create Task</button>
      </form>
    </>
  );
}
