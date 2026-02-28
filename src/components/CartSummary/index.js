import {useState} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => {
  const [paymentMethod, setPaymentMethod] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        const removeAllCartItems = value.removeAllCartItems || (() => {})

        const total = cartList.reduce(
          (acc, each) => acc + each.price * each.quantity,
          0,
        )

        const onConfirmOrder = () => {
          setOrderPlaced(true)
          setTimeout(() => {
            removeAllCartItems()
          }, 1000)
        }

        return (
          <div className="cart-summary-container">
            <h1 className="order-total-value">
              <span className="order-total-label">Order Total:</span> Rs {total}
              /-
            </h1>

            <p className="total-items">{cartList.length} Items in cart</p>

            <Popup
              modal
              trigger={
                <button type="button" className="checkout-button">
                  Checkout
                </button>
              }
            >
              {() => (
                <div className="payment-popup-container">
                  {orderPlaced ? (
                    <p>Your order has been placed successfully</p>
                  ) : (
                    <>
                      <h1>Payment</h1>

                      <div>
                        <input type="radio" id="card" disabled />
                        <label htmlFor="card">Card</label>
                      </div>

                      <div>
                        <input type="radio" id="netbanking" disabled />
                        <label htmlFor="netbanking">Net Banking</label>
                      </div>

                      <div>
                        <input type="radio" id="upi" disabled />
                        <label htmlFor="upi">UPI</label>
                      </div>

                      <div>
                        <input type="radio" id="wallet" disabled />
                        <label htmlFor="wallet">Wallet</label>
                      </div>

                      <div>
                        <input
                          type="radio"
                          id="cod"
                          name="payment"
                          value="Cash on Delivery"
                          onChange={event =>
                            setPaymentMethod(event.target.value)
                          }
                        />
                        <label htmlFor="cod">Cash on Delivery</label>
                      </div>

                      <p>Total Items: {cartList.length}</p>
                      <p>Total Amount: Rs {total}/-</p>

                      <button
                        type="button"
                        disabled={paymentMethod !== 'Cash on Delivery'}
                        onClick={onConfirmOrder}
                      >
                        Confirm Order
                      </button>
                    </>
                  )}
                </div>
              )}
            </Popup>
          </div>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartSummary
