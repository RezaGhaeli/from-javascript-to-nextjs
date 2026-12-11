// Step 1: build elements with React.createElement(type, props, ...children)
const title = React.createElement(
  'h1',
  { id: 'main-title', title: 'Habits I am building' },
  'My Habit Tracker'
);

const desc = React.createElement('p', null, 'Small things, done every day.');

const header = React.createElement('header', null, title, desc);

console.log(title);   // a plain object that describes an <h1>, not a DOM node

ReactDOM.createRoot(document.getElementById('root')).render(header);
