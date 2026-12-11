const { useState, useEffect } = React;

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log('Timer started');
    const intervalId = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    // Cleanup: React runs this when the Timer is removed from the page
    return () => {
      clearInterval(intervalId);
      console.log('Timer stopped');
    };
  }, []); // [] means: run once, after the first render

  return <p className="big">{seconds} s</p>;
}

function App() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <>
      {showTimer ? <Timer /> : <p className="status">The timer is hidden.</p>}

      <div className="row">
        <button onClick={() => setShowTimer((show) => !show)}>
          {showTimer ? 'Hide timer' : 'Show timer'}
        </button>
      </div>
      <p className="muted">Open the Console, then hide and show the timer.</p>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
