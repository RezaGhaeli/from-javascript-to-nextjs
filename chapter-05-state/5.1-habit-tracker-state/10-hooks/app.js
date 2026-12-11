const { useState } = React;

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

const Counter = () => {
  const [days, setDays] = useState(0);

  const addDay = () => setDays(prev => Math.min(prev + 1, 7));
  const removeDay = () => setDays(prev => Math.max(prev - 1, 0));

  return (
    <div className="counter">
      <WeekDots days={days} />
      <button className="decrement" onClick={removeDay} disabled={days === 0}>−</button>
      <span className="counter-days">{days} {days === 1 ? 'day' : 'days'}</span>
      <button className="increment" onClick={addDay} disabled={days === 7}>+</button>
    </div>
  );
};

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

const App = () => {
  const [habits, setHabits] = useState([
    { id: 1, name: 'Stretch for 10 minutes' },
    { id: 2, name: 'Cook dinner at home' },
    { id: 3, name: 'No phone after 10 pm' },
    { id: 4, name: 'Write in a journal' }
  ]);

  const handleRemoveHabit = (id) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  return (
    <div className="tracker">
      <Header title="Habit Tracker" totalHabits={habits.length} />
      {habits.map(habit =>
        <Habit
          name={habit.name}
          id={habit.id}
          key={habit.id.toString()}
          removeHabit={handleRemoveHabit}
        />
      )}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
