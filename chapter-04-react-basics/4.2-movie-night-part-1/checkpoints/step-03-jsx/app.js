// Step 03 - the same elements, written in JSX
const header = (
  <header>
    <div>
      <h1 id="main-title" title="Tonight we watch movies!">Movie Night</h1>
      <p>Four films, one couch, zero arguments.</p>
    </div>
  </header>
);

console.log(header);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(header);
