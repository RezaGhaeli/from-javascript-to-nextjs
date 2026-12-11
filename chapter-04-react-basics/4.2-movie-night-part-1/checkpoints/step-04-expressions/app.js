// Step 04 - JavaScript expressions inside { }
const appName = 'Movie Night';
const host = { first: 'Eloise', last: 'Martin' };
const titleId = 'main-title';
const movieCount = 4;
const snacks = ['popcorn', 'nachos', 'lemonade'];

const getHostName = person => `${person.first} ${person.last}`;

const header = (
  <header>
    <div>
      <h1 id={titleId}>{appName}</h1>
      <p>Hosted by {getHostName(host)}</p>
      <p>{movieCount} films, about {movieCount * 2} hours of screen time</p>
      <p>Snacks: {snacks.join(', ')}</p>
    </div>
  </header>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(header);
