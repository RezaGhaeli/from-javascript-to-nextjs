// Café Order Tally, with hooks — Module 6 exercise lab
// Name: ______________________   Student ID: ______________
//
// This is the finished Café Order Tally from Module 5. App is still a class.
// Your job is to rebuild it with hooks (see the TODO comments and the handout).

// TODO Task 2: delete this array; the data now comes from menu.json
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
      <span className="count">Order: ${ props.orderTotal }</span>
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

// Stateless: shows the quantity from App and reports clicks back to App
// TODO Task 4: read changeQty from context instead of props
const QtyControl = (props) => {
  return (
    <div className="qty">
      <button
        className="qty-action"
        onClick={() => props.changeQty(-1, props.id)}
        disabled={props.qty === 0}
      >-</button>
      <span className="qty-count">{ props.qty }</span>
      <button
        className="qty-action"
        onClick={() => props.changeQty(1, props.id)}
      >+</button>
    </div>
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
              <QtyControl qty={props.qty} id={props.id} changeQty={props.changeQty} />
            </> }
    </div>
  );
};

const Footer = (props) => {
  return (
    <footer>
      { props.available } of { props.total } items available today
      <button className="clear-order" onClick={props.clearOrder}>Clear order</button>
      <button className="clear-order" onClick={props.toggleOrderType}>
        { props.takeOut ? 'Take-out' : 'Dine-in' }
      </button>
    </footer>
  );
};

// TODO Task 1: rewrite App as a function component with useState
class App extends React.Component {
  state = {
    items: this.props.items,
    takeOut: false
  };

  handleToggleOrderType = () => {
    this.setState( prevState => ({ takeOut: !prevState.takeOut }) );
  }

  handleQtyChange = (delta, id) => {
    this.setState( prevState => ({
      items: prevState.items.map( item =>
        item.id === id
          ? { ...item, qty: Math.max(item.qty + delta, 0) }
          : item
      )
    }));
  }

  handleRemoveItem = (id) => {
    this.setState( prevState => ({
      items: prevState.items.filter( item => item.id !== id )
    }));
  }

  handleClearOrder = () => {
    this.setState( prevState => ({
      items: prevState.items.map( item => ({ ...item, qty: 0 }) )
    }));
  }

  render() {
    const available = this.state.items.filter(item => !item.soldOut).length;
    const orderTotal = this.state.items
      .reduce((sum, item) => sum + item.price * item.qty, 0)
      .toFixed(2);

    return (
      <div className="menu">
        <MenuHeader
          cafeName="Your Name's Café"
          itemCount={this.state.items.length}
          orderTotal={orderTotal}
        />

        {/* Menu items */}
        {this.state.items.map( item =>
          <MenuItem
            name={item.name}
            description={item.description}
            price={item.price}
            vegetarian={item.vegetarian}
            soldOut={item.soldOut}
            qty={item.qty}
            id={item.id}
            key={item.id.toString()}
            changeQty={this.handleQtyChange}
            removeItem={this.handleRemoveItem}
          />
        )}

        <Footer
          available={available}
          total={this.state.items.length}
          clearOrder={this.handleClearOrder}
          takeOut={this.state.takeOut}
          toggleOrderType={this.handleToggleOrderType}
        />
      </div>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App items={menu} />);
