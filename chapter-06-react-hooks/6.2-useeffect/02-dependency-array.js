const { useState, useEffect } = React;

function App() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  // A: no dependency array
  useEffect(() => {
    console.log('A · after every render');
  });

  // B: an empty dependency array
  useEffect(() => {
    console.log('B · once, after the first render');
  }, []);

  // C: a dependency array with count in it
  useEffect(() => {
    console.log(`C · count changed to ${count}`);
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <>
      <div className="grid-2">
        <div className="panel">
          <h2>count</h2>
          <p className="big">{count}</p>
          <button onClick={() => setCount((c) => c + 1)}>count + 1</button>
        </div>
        <div className="panel">
          <h2>other</h2>
          <p className="big">{other}</p>
          <button className="secondary" onClick={() => setOther((o) => o + 1)}>other + 1</button>
        </div>
      </div>
      <p className="muted">Watch the Console, and the browser tab's title, as you click each button.</p>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
