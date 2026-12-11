const habits = [
  { id: 1, name: 'Read 20 pages' },
  { id: 2, name: 'Walk 30 minutes' },
  { id: 3, name: 'Practise Spanish' },
  { id: 4, name: 'Drink 8 glasses of water' }
];

const Header = (props) => (
  <header className="tracker-header">
    <h1>{props.title}</h1>
    <span className="stats">Habits: {props.totalHabits}</span>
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

class Counter extends React.Component {
  state = {
    days: 0
  };

  // The next value depends on the current one, so use the updater form.
  // A week has 7 days, so the count stays between 0 and 7.
  addDay = () => {
    this.setState(prevState => ({
      days: Math.min(prevState.days + 1, 7)
    }));
  };

  removeDay = () => {
    this.setState(prevState => ({
      days: Math.max(prevState.days - 1, 0)
    }));
  };

  render() {
    const days = this.state.days;
    return (
      <div className="counter">
        <WeekDots days={days} />
        <button className="decrement"
          onClick={this.removeDay} disabled={days === 0}>−</button>
        <span className="counter-days">{days} {days === 1 ? 'day' : 'days'}</span>
        <button className="increment"
          onClick={this.addDay} disabled={days === 7}>+</button>
      </div>
    );
  }
}

const Habit = (props) => (
  <div className="habit">
    <span className="habit-name">{props.name}</span>
    <Counter />
  </div>
);

const App = (props) => (
  <div className="tracker">
    <Header title="Habit Tracker" totalHabits={props.initialHabits.length} />
    {props.initialHabits.map(habit =>
      <Habit name={habit.name} key={habit.id.toString()} />
    )}
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <App initialHabits={habits} />
);
