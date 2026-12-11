import PriceTag from './PriceTag.jsx';
import QtyControl from './QtyControl.jsx';

// Two sibling spans, no wrapper element
const ItemText = (props) => {
  return (
    <>
      <span className="item-name">
        { props.name }
        { props.vegetarian && <span className="badge-veg">VEG</span> }
      </span>
      <span className="item-desc">{ props.description }</span>
    </>
  );
};

const MenuItem = (props) => {
  return (
    <div className={ props.soldOut ? "menu-item is-sold-out" : "menu-item" }>
      <button className="remove-item" onClick={() => props.removeItem(props.id)}>✖</button>
      <div className="item-text">
        <ItemText
          name={props.name}
          description={props.description}
          vegetarian={props.vegetarian}
        />
      </div>

      { props.soldOut
          ? <span className="sold-out">SOLD OUT</span>
          : <>
              <PriceTag price={props.price} />
              <QtyControl qty={props.qty} id={props.id} />
            </> }
    </div>
  );
};

export default MenuItem;
