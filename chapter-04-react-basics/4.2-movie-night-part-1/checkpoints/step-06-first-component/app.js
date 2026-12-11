// Step 06 - our first component
const Header = () => {
  return (
    <header>
      <h1>Movie Night</h1>
      <span className="stats">Movies: 1</span>
    </header>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Header />);
