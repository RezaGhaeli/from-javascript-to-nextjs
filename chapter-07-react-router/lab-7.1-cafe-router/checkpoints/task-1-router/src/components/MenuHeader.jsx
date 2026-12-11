const MenuHeader = (props) => {
  return (
    <header>
      <h1>{ props.cafeName }</h1>
      <span className="count">Items: { props.itemCount }</span>
      <span className="count">Order: ${ props.orderTotal }</span>
    </header>
  );
};

export default MenuHeader;
