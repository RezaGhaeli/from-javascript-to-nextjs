const Header = (props) => (
  <header className="tracker-header">
    <h1>{props.title}</h1>
    <span className="stats">Habits: {props.totalHabits}</span>
  </header>
);

const Counter = (props) => (
  <div className="counter">
    <button className="decrement">−</button>
    <span className="counter-days">{props.days} {props.days === 1 ? 'day' : 'days'}</span>
    <button className="increment">+</button>
  </div>
);

const Habit = (props) => (
  <div className="habit">
    <span className="habit-name">{props.name}</span>
    <Counter days={props.days} />
  </div>
);

const App = () => (
  <div className="tracker">
    <Header title="Habit Tracker" totalHabits={2} />
    <Habit name="Read 20 pages" days={3} />
    <Habit name="Walk 30 minutes" days={5} />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
