import { useState } from 'react';
import { Link, Outlet } from 'react-router';
import MenuHeader from './MenuHeader.jsx';
import Footer from './Footer.jsx';

// The frame around every page: header, navigation, <Outlet />, footer
const Layout = (props) => {
  const [takeOut, setTakeOut] = useState(false);

  return (
    <div className="menu">
      <MenuHeader
        cafeName="Alex's Café"
        itemCount={props.itemCount}
        orderTotal={props.orderTotal}
      />

      <nav className="main-nav">
        <Link to="/">Menu</Link>
        <Link to="/order">Your order</Link>
        <Link to="/about">About</Link>
      </nav>

      <main>
        <Outlet />
      </main>

      <Footer
        available={props.available}
        total={props.itemCount}
        clearOrder={props.onClearOrder}
        takeOut={takeOut}
        toggleOrderType={() => setTakeOut( prev => !prev )}
      />
    </div>
  );
};

export default Layout;
