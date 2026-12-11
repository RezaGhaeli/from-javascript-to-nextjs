import { useState, useEffect } from 'react';
import { Navigate, Routes, Route } from 'react-router';
import { OrderContext } from './OrderContext.js';
import Layout from './components/Layout.jsx';
import MenuPage from './pages/MenuPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ItemPage from './pages/ItemPage.jsx';
import ThanksPage from './pages/ThanksPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

const App = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load the menu once, when App first appears
  useEffect(() => {
    const loadMenu = async () => {
      try {
        const response = await fetch('/menu.json');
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

  // The menu lives here, above the routes, so every page sees the same items and quantities
  return (
    <OrderContext.Provider value={{ changeQty: handleQtyChange }}>
      <Routes>
        <Route element={
          <Layout
            itemCount={items.length}
            orderTotal={orderTotal}
            available={available}
            onClearOrder={handleClearOrder}
          />
        }>
          <Route index element={
            <MenuPage
              items={items}
              loading={loading}
              error={error}
              onRemoveItem={handleRemoveItem}
            />
          } />
          <Route path="order" element={
            <OrderPage items={items} orderTotal={orderTotal} onClearOrder={handleClearOrder} />
          } />
          <Route path="about" element={<AboutPage />} />
          <Route path="menu/:itemId" element={
            <ItemPage items={items} loading={loading} error={error} />
          } />
          <Route path="thanks" element={<ThanksPage />} />
          {/* An old address: send it to the menu */}
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </OrderContext.Provider>
  );
};

export default App;
