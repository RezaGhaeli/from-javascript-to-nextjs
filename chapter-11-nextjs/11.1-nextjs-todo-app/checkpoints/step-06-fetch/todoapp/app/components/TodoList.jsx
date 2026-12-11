'use client';

import { useState, useEffect } from 'react';

function Todo({ task }) {
  return (
    <tr>
      <td>{task.activity}</td>
    </tr>
  );
}

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTasks() {
      const res = await fetch('/api/tasks');
      const data = await res.json();
      setTasks(data);
      setLoading(false);
    }
    loadTasks();
  }, []);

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
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <Todo key={task._id} task={task} />
          ))}
        </tbody>
      </table>
      {tasks.length === 0 && <p>No tasks yet. Add one!</p>}
    </>
  );
}
