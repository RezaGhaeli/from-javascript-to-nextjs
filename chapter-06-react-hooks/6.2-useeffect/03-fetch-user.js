const { useState, useEffect } = React;

function App() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Becomes true if userId changes before this request has finished
    let ignore = false;

    const loadUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        if (!ignore) setUser(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadUser();

    // Cleanup: an answer that arrives after userId has moved on is ignored
    return () => {
      ignore = true;
    };
  }, [userId]); // fetch again whenever userId changes

  return (
    <>
      <div className="row">
        <button onClick={() => setUserId((id) => id - 1)} disabled={userId <= 1}>
          ← Previous
        </button>
        <span>User {userId}</span>
        <button onClick={() => setUserId((id) => id + 1)} disabled={userId >= 10}>
          Next →
        </button>
        <button className="secondary" onClick={() => setUserId(99)}>
          Try user 99
        </button>
      </div>

      {loading && <p className="status">Loading user {userId}…</p>}
      {error && <p className="status error">Could not load user {userId} ({error})</p>}
      {!loading && !error && user && (
        <div className="panel">
          <h2>{user.name}</h2>
          <p className="muted">
            {user.email} · {user.address.city} · works at {user.company.name}
          </p>
        </div>
      )}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
