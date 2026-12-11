import { Link, useNavigate } from 'react-router';
import QtyControl from '../components/QtyControl.jsx';

// /order: only the items with a quantity above 0
const OrderPage = (props) => {
  const ordered = props.items.filter( item => item.qty > 0 );
  const navigate = useNavigate();

  // Remember the total, empty the order, then show the thank-you page
  const handlePlaceOrder = () => {
    const total = props.orderTotal;
    props.onClearOrder();
    navigate('/thanks', { state: { total: total } });
  };

  if (ordered.length === 0) {
    return (
      <section className="page">
        <h2>Your order</h2>
        <p className="empty">Nothing ordered yet. <Link to="/">Browse the menu</Link>.</p>
      </section>
    );
  }

  return (
    <section className="page">
      <h2>Your order</h2>
      <table className="order-table">
        <tbody>
          {ordered.map( item =>
            <tr key={item.id}>
              <td>{item.name}</td>
              <td><QtyControl qty={item.qty} id={item.id} /></td>
              <td className="num">${(item.price * item.qty).toFixed(2)}</td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="2">Total</td>
            <td className="num">${props.orderTotal}</td>
          </tr>
        </tfoot>
      </table>
      <button className="place-order" onClick={handlePlaceOrder}>Place order</button>
    </section>
  );
};

export default OrderPage;
