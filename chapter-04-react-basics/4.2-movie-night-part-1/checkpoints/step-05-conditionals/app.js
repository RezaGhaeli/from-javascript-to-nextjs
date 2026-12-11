// Step 05 - conditional expressions: ? : and &&
const appName = 'Movie Night';
const isFriday = true;
const hasPopcorn = false;
const guests = 3;

const statusMessage = isFriday ? (
  <p>Tonight is movie night!</p>
) : (
  <p>See you on Friday.</p>
);

const header = (
  <header>
    <div>
      <h1>{appName}</h1>
      {statusMessage}
      <p>{guests > 0 ? `${guests} guests are coming` : 'Nobody RSVPed yet'}</p>
      {hasPopcorn && <p>The popcorn is ready.</p>}
      {!hasPopcorn && <p>Someone needs to buy popcorn.</p>}
    </div>
  </header>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(header);
