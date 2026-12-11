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

  addDay = () => {
    this.setState(prevState => ({ days: Math.min(prevState.days + 1, 7) }));
  };

  removeDay = () => {
    this.setState(prevState => ({ days: Math.max(prevState.days - 1, 0) }));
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
    <span className="habit-name">
      <button
        className="remove-habit"
        title="Remove this habit"
        onClick={() => props.removeHabit(props.id)}>✕</button>
      {props.name}
    </span>
    <Counter />
  </div>
);

class App extends React.Component {
  state = {
    habits: [
      { id: 1, name: 'Read 20 pages' },
      { id: 2, name: 'Walk 30 minutes' },
      { id: 3, name: 'Practise Spanish' },
      { id: 4, name: 'Drink 8 glasses of water' }
    ]
  };

  handleRemoveHabit = (id) => {
    this.setState(prevState => ({
      habits: prevState.habits.filter(h => h.id !== id)
    }));
  };

  render() {
    return (
      <div className="tracker">
        <Header title="Habit Tracker" totalHabits={this.state.habits.length} />
        {this.state.habits.map(habit =>
          <Habit
            name={habit.name}
            id={habit.id}
            key={habit.id.toString()}
            removeHabit={this.handleRemoveHabit}
          />
        )}
      </div>
    );
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
