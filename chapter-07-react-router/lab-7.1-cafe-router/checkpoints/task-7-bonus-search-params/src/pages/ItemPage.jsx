import { Link, useParams } from 'react-router';
import PriceTag from '../components/PriceTag.jsx';
import QtyControl from '../components/QtyControl.jsx';

// /menu/:itemId, for example /menu/2
const ItemPage = (props) => {
  const { itemId } = useParams();

  if (props.loading) {
    return <p className="status">Loading the menu…</p>;
  }
  if (props.error) {
    return <p className="status status-error">{props.error}</p>;
  }

  // itemId is a string ("2"); the ids in menu.json are numbers
  const item = props.items.find( i => i.id === Number(itemId) );

  if (!item) {
    return (
      <section className="page not-found">
        <h2>Item not found</h2>
        <p>There is no menu item with the id “{itemId}”.</p>
        <Link className="back-link" to="/">← Back to the menu</Link>
      </section>
    );
  }

  return (
    <article className="page">
      <h2>
        {item.name}
        {item.vegetarian && <span className="badge-veg">VEG</span>}
      </h2>
      <p>{item.description}</p>

      {item.soldOut
        ? <span className="sold-out">SOLD OUT</span>
        : <div className="item-buy">
            <PriceTag price={item.price} />
            <QtyControl qty={item.qty} id={item.id} />
          </div>}

      <Link className="back-link" to="/">← Back to the menu</Link>
    </article>
  );
};

export default ItemPage;
