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

  // Arrow-function class fields keep `this` pointing at the component
  addDay = () => {
    this.setState({ days: this.state.days + 1 });
  };

  removeDay = () => {
    this.setState({ days: this.state.days - 1 });
  };

  render() {
    const days = this.state.days;
    return (
      <div className="counter">
        <WeekDots days={days} />
        <button className="decrement" onClick={this.removeDay}>−</button>
        <span className="counter-days">{days} {days === 1 ? 'day' : 'days'}</span>
        <button className="increment" onClick={this.addDay}>+</button>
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
