// Step 2: the same elements written in JSX (Babel turns it into createElement calls)
const header = (
  <header>
    <h1 id="main-title" title="Habits I am building">My Habit Tracker</h1>
    <p>Small things, done every day.</p>
  </header>
);

console.log(header);

ReactDOM.createRoot(document.getElementById('root')).render(header);
