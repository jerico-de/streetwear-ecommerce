import { useCart } from '../../hooks/useCart.jsx';
import { formatPrice } from '../../data/index.jsx';
import './Cart.css';

export default function Cart({ isOpen, onClose }) {
  const { items, totalItems, totalPrice, dispatch } = useCart();

  return (
    <>
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">Cart <span>({totalItems})</span></h2>
          <button className="cart-drawer__close" onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <p>Your cart is empty.</p>
              <button className="cart-drawer__continue" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="cart-items">
              {items.map((item) => (
                <li key={item.key} className="cart-item">
                  <div className="cart-item__img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item__info">
                    <p className="cart-item__name">{item.name}</p>
                    <p className="cart-item__meta">{item.selectedSize} / {item.selectedColor}</p>
                    <p className="cart-item__price">{formatPrice(item.price)}</p>
                    <div className="cart-item__qty">
                      <button onClick={() =>
                        dispatch({ type: 'UPDATE_QTY', key: item.key, qty: item.qty - 1 })
                      }>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() =>
                        dispatch({ type: 'UPDATE_QTY', key: item.key, qty: item.qty + 1 })
                      }>+</button>
                    </div>
                  </div>
                  <button
                    className="cart-item__remove"
                    onClick={() => dispatch({ type: 'REMOVE', key: item.key })}
                    aria-label="Remove"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M18 6 6 18M6 6l12 12"/>
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__total">
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <button className="cart-drawer__checkout">
              Checkout
            </button>
            <button
              className="cart-drawer__clear"
              onClick={() => dispatch({ type: 'CLEAR' })}
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
      {isOpen && <div className="overlay" onClick={onClose} />}
    </>
  );
}
