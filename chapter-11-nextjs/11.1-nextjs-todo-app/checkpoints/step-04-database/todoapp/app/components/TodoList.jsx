// No 'use client' at the top: this is a Server Component.
// It runs on the server, and the browser receives finished HTML.

function Todo({ task }) {
  return (
    <tr>
      <td>{task.activity}</td>
    </tr>
  );
}

export default function TodoList() {
  const tasks = [
    { _id: '1', activity: 'Read the Next.js handout' },
    { _id: '2', activity: 'Finish the React Router lab' },
    { _id: '3', activity: 'Buy coffee beans' },
  ];

  console.log('TodoList rendered'); // where does this appear?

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
    </>
  );
}
