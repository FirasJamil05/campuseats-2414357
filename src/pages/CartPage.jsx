import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'

import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function CartPage() {
  const {cart, total, clearCart} = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const online = useOnlineStatus()
  const [error, setError] = useState('')
  
  async function handlePlaceOrder(details) {
    setError('')
    
    // Offline: do not wait. Firestore keeps the order on the phone, sends it later.
    if (!online) {
      placeOrders(user, cart, details).catch((err) => console.error('Not sent:', err))
      clearCart()
      navigate('/orders')
      return
    }
    
    try {
      await placeOrders(user, cart, details) // online: wait, so errors can be shown
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    }
  }

  if (cart.length === 0) {
    return (
      <section>
        <h2 className="section-title">Your cart</h2>

        <p className="muted">
          Your cart is empty. Pick something from a menu first.
        </p>

        <Link to="/">Browse vendors</Link>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">Your cart</h2>

      <div className="cart-layout">
        <div className="card">
          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={line.item.id}
                line={line}
              />
            ))}
          </ul>

          <p className="cart-total">
            Total: RM {total.toFixed(2)}
          </p>
        </div>

        <CheckoutForm
          defaultName={user?.displayName ?? ''}
          onPlaceOrder={handlePlaceOrder}
        />
      </div>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </section>
  )
}

export default CartPage