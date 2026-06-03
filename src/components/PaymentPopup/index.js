/* eslint-disable import/no-unresolved */
import {useState} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import './index.css'

const PaymentPopup = props => {
  const {cartList} = props

  const [isCodSelected, setIsCodSelected] = useState(false)
  const [isOrderPlaced, setIsOrderPlaced] = useState(false)

  const totalItems = cartList.reduce(
    (total, eachItem) => total + eachItem.quantity,
    0,
  )

  const totalPrice = cartList.reduce(
    (total, eachItem) => total + eachItem.price * eachItem.quantity,
    0,
  )

  const onSelectCod = () => {
    setIsCodSelected(true)
  }

  const onClickConfirm = () => {
    setIsOrderPlaced(true)
  }

  return (
    <Popup
      modal
      trigger={
        <button type="button" className="checkout-btn">
          Checkout
        </button>
      }
    >
      <div className="popup-container">
        <h1 className="payment-heading">Payment Method</h1>

        <div className="payment-options">
          <label className="payment-label">
            <input type="radio" name="payment" disabled />
            Card
          </label>

          <label className="payment-label">
            <input type="radio" name="payment" disabled />
            Net Banking
          </label>

          <label className="payment-label">
            <input type="radio" name="payment" disabled />
            UPI
          </label>

          <label className="payment-label">
            <input type="radio" name="payment" disabled />
            Wallet
          </label>

          <label className="payment-label">
            <input
              type="radio"
              name="payment"
              checked={isCodSelected}
              onChange={onSelectCod}
            />
            Cash on Delivery
          </label>
        </div>

        <div className="summary-container">
          <p>Total Items: {totalItems}</p>
          <p>Total Price: Rs {totalPrice}/-</p>
        </div>

        <button
          type="button"
          className="confirm-btn"
          disabled={!isCodSelected}
          onClick={onClickConfirm}
        >
          Confirm Order
        </button>

        {isOrderPlaced && (
          <p className="success-message">
            Your order has been placed successfully
          </p>
        )}
      </div>
    </Popup>
  )
}

export default PaymentPopup
