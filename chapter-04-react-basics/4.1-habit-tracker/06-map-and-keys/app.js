const habits = [
  { id: 1, name: 'Read 20 pages', days: 3 },
  { id: 2, name: 'Walk 30 minutes', days: 5 },
  { id: 3, name: 'Practise Spanish', days: 2 },
  { id: 4, name: 'Drink 8 glasses of water', days: 6 }
];

// A fragment (<> </>) groups elements without adding an extra <div>
const Stats = (props) => (
  <>
    <span>Habits: {props.totalHabits}</span>
    {' · '}
    <span>Days logged: {props.totalDays}</span>
  </>
);

const Header = (props) => (
  <header className="tracker-header">
    <h1>{props.title}</h1>
    <span className="stats">
      <Stats totalHabits={props.totalHabits} totalDays={props.totalDays} />
    </span>
  </header>
);

// Seven dots, one per day of the week; the first `days` dots are filled.
const WeekDots = (props) => (
  <div className="week">
    {Array.from({ length: 7 }, (_, i) =>
      <span key={i} className={i < props.days ? 'dot done' : 'dot'} />
    )}
  </div>
);

const Counter = (props) => (
  <div className="counter">
    <WeekDots days={props.days} />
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

const App = (props) => (
  <div className="tracker">
    <Header
      title="Habit Tracker"
      totalHabits={props.initialHabits.length}
      totalDays={props.initialHabits.reduce((sum, h) => sum + h.days, 0)}
    />

    {props.initialHabits.map(habit =>
      <Habit name={habit.name} days={habit.days} key={habit.id.toString()} />
    )}
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <App initialHabits={habits} />
);
