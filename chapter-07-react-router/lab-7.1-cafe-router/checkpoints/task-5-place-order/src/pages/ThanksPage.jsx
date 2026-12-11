import { Link, useLocation } from 'react-router';

// /thanks: reads the total that OrderPage sent with navigate()
const ThanksPage = () => {
  const location = useLocation();
  const total = location.state?.total;

  return (
    <section className="page thanks">
      <h2>Thank you!</h2>
      {total
        ? <p>Your order of <strong>${total}</strong> is being prepared.</p>
        : <p>There is no order to show.</p>}
      <Link className="back-link" to="/">← Back to the menu</Link>
    </section>
  );
};

export default ThanksPage;
