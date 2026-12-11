import { useState, useEffect, useRef, useMemo } from 'react';
import { OrderContext } from './OrderContext.js';
import MenuHeader from './components/MenuHeader.jsx';
import MenuItem from './components/MenuItem.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [takeOut, setTakeOut] = useState(false);
  const searchInput = useRef(null);

  // Load the menu once, when App first appears
  useEffect(() => {
    const loadMenu = async () => {
      try {
        const response = await fetch('./menu.json');
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        setItems(data);
      } catch (err) {
        setError(`Could not load the menu (${err.message})`);
      } finally {
        setLoading(false);
      }
    };

    loadMenu();
  }, []);

  // Put the cursor in the search box when the page opens
  useEffect(() => {
    searchInput.current.focus();
  }, []);

  const handleQtyChange = (delta, id) => {
    setItems( prevItems => prevItems.map( item =>
      item.id === id
        ? { ...item, qty: Math.max(item.qty + delta, 0) }
        : item
    ));
  };

  const handleRemoveItem = (id) => {
    setItems( prevItems => prevItems.filter( item => item.id !== id ) );
  };

  const handleClearOrder = () => {
    setItems( prevItems => prevItems.map( item => ({ ...item, qty: 0 }) ) );
  };

  const available = items.filter(item => !item.soldOut).length;
  const orderTotal = items
    .reduce((sum, item) => sum + item.price * item.qty, 0)
    .toFixed(2);

  // Keep the browser tab in step with the order
  useEffect(() => {
    document.title = `Order: $${orderTotal}`;
  }, [orderTotal]);

  // Only recalculated when items, search or vegOnly change
  const visibleItems = useMemo(() => {
    const text = search.toLowerCase();
    return items
      .filter( item => item.name.toLowerCase().includes(text) )
      .filter( item => (vegOnly ? item.vegetarian : true) );
  }, [items, search, vegOnly]);

  return (
    <OrderContext.Provider value={{ changeQty: handleQtyChange }}>
      <div className="menu">
        <MenuHeader
          cafeName="Alex's Café"
          itemCount={items.length}
          orderTotal={orderTotal}
        />

        <div className="search">
          <input
            ref={searchInput}
            type="search"
            placeholder="Search the menu…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <label>
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => setVegOnly(e.target.checked)}
            /> Vegetarian only
          </label>
        </div>

        {loading && <p className="status">Loading the menu…</p>}
        {error && <p className="status status-error">{error}</p>}

        {/* Menu items */}
        {visibleItems.map( item =>
          <MenuItem
            name={item.name}
            description={item.description}
            price={item.price}
            vegetarian={item.vegetarian}
            soldOut={item.soldOut}
            qty={item.qty}
            id={item.id}
            key={item.id.toString()}
            removeItem={handleRemoveItem}
          />
        )}

        <Footer
          available={available}
          total={items.length}
          clearOrder={handleClearOrder}
          takeOut={takeOut}
          toggleOrderType={() => setTakeOut( prev => !prev )}
        />
      </div>
    </OrderContext.Provider>
  );
};

export default App;
