'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import authFetch from '@/lib/authFetch';

function Todo({ task, onDelete }) {
  return (
    <tr>
      <td>{task.activity}</td>
      <td className="text-end">
        <Link href={`/update/${task._id}`} className="btn btn-sm btn-outline-primary me-2">
          Edit
        </Link>
        <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </td>
    </tr>
  );
}

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTasks() {
      const res = await authFetch('/api/tasks');
      const data = await res.json();
      setTasks(data);
      setLoading(false);
    }
    loadTasks();
  }, []);

  async function deleteTask(id) {
    await authFetch(`/api/tasks/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter((task) => task._id !== id));
  }

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <>
      <h1>Logged Todos</h1>
      <table className="table table-hover bg-white shadow-sm">
        <thead>
          <tr>
            <th>Activity</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <Todo key={task._id} task={task} onDelete={deleteTask} />
          ))}
        </tbody>
      </table>
      {tasks.length === 0 && <p>No tasks yet. Add one!</p>}
    </>
  );
}
