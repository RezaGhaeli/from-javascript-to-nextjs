// Step 02 - building elements with React.createElement()
const title = React.createElement(
  'h1',
  { id: 'main-title', title: 'Tonight we watch movies!' },
  'Movie Night'
);

const desc = React.createElement(
  'p',
  null,
  'Four films, one couch, zero arguments.'
);

const header = React.createElement(
  'header',
  null,
  title,
  desc
);

console.log(title);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(header);
