'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import authFetch from '@/lib/authFetch';

export default function EditTask({ id }) {
  const [activity, setActivity] = useState('');
  const router = useRouter();

  // Load the task once, so the box starts with its current text
  useEffect(() => {
    async function loadTask() {
      const res = await authFetch(`/api/tasks/${id}`);
      const data = await res.json();
      if (res.ok) {
        setActivity(data.activity);
      }
    }
    loadTask();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    await authFetch(`/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ activity }),
    });
    router.push('/');
  }

  return (
    <>
      <h1>Edit Task</h1>
      <form onSubmit={handleSubmit} className="card card-body shadow-sm">
        <label htmlFor="activity" className="form-label">Task</label>
        <input
          id="activity"
          className="form-control mb-3"
          required
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Update Task</button>
      </form>
    </>
  );
}
