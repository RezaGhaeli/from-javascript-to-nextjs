// Café Order Tally — Module 5 exercise lab
// Name: ______________________   Student ID: ______________
//
// This is the finished Café Menu Board from Module 4, with one new field in the
// data: qty (how many of each item are in the current order). Nothing is
// interactive yet. Your job is to add state and make the order work.

const menu = [
  {
    id: 1,
    name: "Espresso",
    description: "A double shot, pulled short",
    price: 3.25,
    vegetarian: true,
    soldOut: false,
    qty: 0
  },
  {
    id: 2,
    name: "Maple Latte",
    description: "Espresso, steamed milk and maple syrup",
    price: 5.5,
    vegetarian: true,
    soldOut: false,
    qty: 0
  },
  {
    id: 3,
    name: "Smoked Salmon Bagel",
    description: "Cream cheese, capers and red onion",
    price: 9.75,
    vegetarian: false,
    soldOut: false,
    qty: 0
  },
  {
    id: 4,
    name: "Butter Croissant",
    description: "Baked fresh every morning",
    price: 3.95,
    vegetarian: true,
    soldOut: true,
    qty: 0
  },
  {
    id: 5,
    name: "Turkey Club",
    description: "Roast turkey, bacon and tomato on sourdough",
    price: 11.5,
    vegetarian: false,
    soldOut: false,
    qty: 0
  }
];

const MenuHeader = (props) => {
  return (
    <header>
      <h1>{ props.cafeName }</h1>
      <span className="count">Items: { props.itemCount }</span>
      {/* TODO Task 4: a second pill showing the order total */}
    </header>
  );
};

const PriceTag = (props) => {
  return <span className="price">${ props.price.toFixed(2) }</span>;
};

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

// TODO Task 2: QtyControl component

const MenuItem = (props) => {
  return (
    <div className={ props.soldOut ? "menu-item is-sold-out" : "menu-item" }>
      {/* TODO Task 5: remove button */}
      <div className="item-text">
        <ItemText
          name={props.name}
          description={props.description}
          vegetarian={props.vegetarian}
        />
      </div>

      { props.soldOut
          ? <span className="sold-out">SOLD OUT</span>
          : <PriceTag price={props.price} /> }
    </div>
  );
};

const Footer = (props) => {
  return (
    <footer>
      { props.available } of { props.total } items available today
      {/* TODO Task 5: Clear order button */}
    </footer>
  );
};

// TODO Task 1: turn App into a class component that keeps the items in state
const App = (props) => {
  const available = props.items.filter(item => !item.soldOut).length;

  return (
    <div className="menu">
      <MenuHeader
        cafeName="Your Name's Café"
        itemCount={props.items.length}
      />

      {/* Menu items */}
      {props.items.map( item =>
        <MenuItem
          name={item.name}
          description={item.description}
          price={item.price}
          vegetarian={item.vegetarian}
          soldOut={item.soldOut}
          key={item.id.toString()}
        />
      )}

      <Footer available={available} total={props.items.length} />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App items={menu} />);
