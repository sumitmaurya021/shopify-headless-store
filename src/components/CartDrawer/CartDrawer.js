import React from 'react';
import { useCart, CartLineProvider, CartLineQuantityAdjustButton, Money } from '@shopify/hydrogen-react';
import '../../assets/css/CartDrawer.css';

function CartDrawer({ isCartOpen, setIsCartOpen }) {
  const { lines, cost, checkoutUrl, totalQuantity } = useCart();

  const handleClose = () => {
    setIsCartOpen(false);
  };

  return (
    <>
      <div 
        className={`cart-overlay ${isCartOpen ? 'cart-overlay--open' : ''}`} 
        onClick={handleClose}
      />
      
      <div className={`cart-drawer ${isCartOpen ? 'cart-drawer--open' : ''}`}>
        <div className="cart-drawer__header">
          <h2>Your Cart ({totalQuantity || 0})</h2>
          <button className="cart-drawer__close-btn" onClick={handleClose}>
            &times;
          </button>
        </div>

        <div className="cart-drawer__content">
          {(!lines || lines.length === 0) ? (
            <div className="cart-drawer__empty">
              <p>Your cart is currently empty.</p>
              <button className="cart-drawer__continue-btn" onClick={handleClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="cart-drawer__list">
              {lines.map((line) => (
                <CartLineProvider key={line.id} line={line}>
                  <li className="cart-item">
                    <img 
                      src={line.merchandise?.image?.url} 
                      alt={line.merchandise?.image?.altText || line.merchandise?.product?.title} 
                      className="cart-item__image"
                    />
                    <div className="cart-item__details">
                      <h4 className="cart-item__title">{line.merchandise?.product?.title}</h4>
                      <p className="cart-item__variant">{line.merchandise?.title !== 'Default Title' ? line.merchandise?.title : ''}</p>
                      
                      <div className="cart-item__price">
                        {line.cost?.totalAmount && (
                          <Money data={line.cost.totalAmount} />
                        )}
                      </div>

                      <div className="cart-item__actions">
                        <div className="cart-item__quantity">
                          <CartLineQuantityAdjustButton adjust="decrease" className="quantity-btn">
                            -
                          </CartLineQuantityAdjustButton>
                          <span className="quantity-value">{line.quantity}</span>
                          <CartLineQuantityAdjustButton adjust="increase" className="quantity-btn">
                            +
                          </CartLineQuantityAdjustButton>
                        </div>
                        <CartLineQuantityAdjustButton adjust="remove" className="remove-btn">
                          Remove
                        </CartLineQuantityAdjustButton>
                      </div>
                    </div>
                  </li>
                </CartLineProvider>
              ))}
            </ul>
          )}
        </div>

        {lines && lines.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__summary">
              <div className="cart-drawer__summary-row">
                <span>Subtotal</span>
                {cost?.subtotalAmount ? <Money data={cost.subtotalAmount} /> : <span>-</span>}
              </div>
              <p className="cart-drawer__tax-note">Shipping, taxes, and discount codes calculated at checkout.</p>
            </div>
            {checkoutUrl && (
              <a href={checkoutUrl} className="cart-drawer__checkout-btn">
                Proceed to Checkout
              </a>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
