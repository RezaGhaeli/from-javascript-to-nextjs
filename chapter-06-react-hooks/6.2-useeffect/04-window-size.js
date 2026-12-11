const { useState, useEffect } = React;

function WindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    console.log('resize listener added');

    // Cleanup: take the listener off again when WindowSize leaves the page
    return () => {
      window.removeEventListener('resize', handleResize);
      console.log('resize listener removed');
    };
  }, []);

  return <p className="big">{size.width} × {size.height}</p>;
}

function App() {
  const [show, setShow] = useState(true);

  return (
    <>
      {show ? <WindowSize /> : <p className="status">Not tracking the window.</p>}

      <div className="row">
        <button onClick={() => setShow((s) => !s)}>
          {show ? 'Stop tracking' : 'Start tracking'}
        </button>
      </div>
      <p className="muted">Resize the browser window, then stop and start tracking.</p>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
