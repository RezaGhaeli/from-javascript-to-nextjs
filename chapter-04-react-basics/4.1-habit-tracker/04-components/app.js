// Step 4: components, and components inside components (composition)
function Header() {
  return (
    <header className="tracker-header">
      <h1>Habit Tracker</h1>
      <span className="stats">Habits: 1</span>
    </header>
  );
}

const Counter = () => (
  <div className="counter">
    <button className="decrement">−</button>
    <span className="counter-days">3 days</span>
    <button className="increment">+</button>
  </div>
);

const Habit = () => (
  <div className="habit">
    <span className="habit-name">Read 20 pages</span>
    <Counter />
  </div>
);

const App = () => (
  <div className="tracker">
    <Header />
    <Habit />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
