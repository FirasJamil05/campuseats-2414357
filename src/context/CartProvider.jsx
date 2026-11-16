import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

function CartProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.uid ?? 'guest'

  // Keep the cart in localStorage
  const [cart, setCart] = useLocalStorage(
    `campuseats-cart-${userId}`,
    []
  )

  const count = cart.reduce(
    (sum, line) => sum + line.qty,
    0
  )

  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  )

  // Add food to cart
  function addToCart(item) {
    setCart((previous) => {
      const found = previous.find(
        (line) => line.item.id === item.id
      )

      return found
        ? previous.map((line) =>
            line.item.id === item.id
              ? { ...line, qty: line.qty + 1 }
              : line
          )
        : [...previous, { item, qty: 1, note: '' }]
    })
  }

  // Change quantity
  function changeQty(itemId, delta) {
    setCart((previous) =>
      previous
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  // Remove food
  function removeFromCart(itemId) {
    setCart((previous) =>
      previous.filter((line) => line.item.id !== itemId)
    )
  }

  // Keep your personal feature
  function changeNote(itemId, note) {
    if (!user) return

    setCart((previous) =>
      previous.map((line) =>
        line.item.id === itemId
          ? { ...line, note }
          : line
      )
    )
  }

  // Clear cart after successful order
  function clearCart() {
    setCart([])
  }

  const value = {
    cart,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    changeNote,
    clearCart,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider