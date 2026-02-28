import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const total = cartList.reduce(
        (acc, each) => acc + each.price * each.quantity,
        0,
      )

      return (
        <>
          <div className="cart-summary-container">
            <h1 className="order-total-value">
              <span className="order-total-label">Order Total:</span> Rs {total}/-
            </h1>

            {/* ✅ EXACT TEXT REQUIRED */}
            <p className="total-items">
              {cartList.length} Items in cart
            </p>

            <button type="button" className="checkout-button d-sm-none">
              Checkout
            </button>
          </div>

          <button type="button" className="checkout-button d-lg-none">
            Checkout
          </button>
        </>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
