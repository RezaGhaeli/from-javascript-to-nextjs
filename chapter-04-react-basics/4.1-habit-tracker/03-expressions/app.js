// Step 3: JavaScript expressions inside { }
const appName = 'My Habit Tracker';
const tagline = 'Small things, done every day.';
const doneToday = 3;
const goal = 4;

const header = (
  <header>
    <h1 id="main-title">{appName.toUpperCase()}</h1>
    <p>{tagline}</p>
    <p>Done today: {doneToday} of {goal}</p>

    {/* a ternary chooses between two pieces of JSX */}
    {doneToday >= goal ? <p>Goal reached!</p> : <p>{goal - doneToday} to go.</p>}

    {/* && shows something only when the condition is true */}
    {doneToday === 0 && <p>Start with the easiest one.</p>}
  </header>
);

ReactDOM.createRoot(document.getElementById('root')).render(header);
