const PriceTag = (props) => {
  return <span className="price">${ props.price.toFixed(2) }</span>;
};

export default PriceTag;
