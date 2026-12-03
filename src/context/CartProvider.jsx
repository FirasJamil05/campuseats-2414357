import { useCallback, useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

function CartProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.uid ?? 'guest'

  // Keep the cart in localStorage for each user.
  const [cart, setCart] = useLocalStorage(
    `campuseats-cart-${userId}`,
    []
  )

  // Add food to the cart.
  const addToCart = useCallback((item) => {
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
  }, [setCart])

  // Change the quantity of a food item.
  const changeQty = useCallback((itemId, delta) => {
    setCart((previous) =>
      previous
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }, [setCart])

  // Remove a food item from the cart.
  const removeFromCart = useCallback((itemId) => {
    setCart((previous) =>
      previous.filter((line) => line.item.id !== itemId)
    )
  }, [setCart])

  // Save an order note for a cart item.
  const changeNote = useCallback((itemId, note) => {
    if (!user) return

    setCart((previous) =>
      previous.map((line) =>
        line.item.id === itemId
          ? { ...line, note }
          : line
      )
    )
  }, [user, setCart])

  // Clear the cart after a successful order.
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // Keep the context value stable when its data has not changed.
  const value = useMemo(() => {
    const count = cart.reduce(
      (sum, line) => sum + line.qty,
      0
    )

    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0
    )

    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      changeNote,
      clearCart,
    }
  }, [
    cart,
    addToCart,
    changeQty,
    removeFromCart,
    changeNote,
    clearCart,
  ])

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider