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

export default Footer;
