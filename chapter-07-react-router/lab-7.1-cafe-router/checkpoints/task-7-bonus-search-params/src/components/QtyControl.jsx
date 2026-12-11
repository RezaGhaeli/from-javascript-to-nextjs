import { useContext } from 'react';
import { OrderContext } from '../OrderContext.js';

// Stateless: shows the quantity from App; reads changeQty from context
const QtyControl = (props) => {
  const { changeQty } = useContext(OrderContext);

  return (
    <div className="qty">
      <button
        className="qty-action"
        onClick={() => changeQty(-1, props.id)}
        disabled={props.qty === 0}
      >-</button>
      <span className="qty-count">{ props.qty }</span>
      <button
        className="qty-action"
        onClick={() => changeQty(1, props.id)}
      >+</button>
    </div>
  );
};

export default QtyControl;
