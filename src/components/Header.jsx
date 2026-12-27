import { NavLink, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useInstallPrompt } from '../hooks/useInstallPrompt.js'

function Header() {
  const { count } = useCart()
  const { user, role, logout } = useAuth()
  const { canInstall, install } = useInstallPrompt()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }
  
  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>

      <nav className="nav" aria-label="Main navigation">
        {canInstall && (
          <button type="button" className="link install-btn" onClick={install}>
            Install app
            </button>
          )}
        
        <NavLink to="/" end>Vendors</NavLink>

        <NavLink to="/orders">My Orders</NavLink>

        <NavLink to="/cart" className="cart">
          Cart <span className="badge">{count}</span>
        </NavLink>

        {user && role === 'vendor' && (
          <NavLink to="/dashboard">Dashboard</NavLink>
        )}

        {user && role === 'admin' && (
          <NavLink to="/admin">Admin</NavLink>
        )}

        {user && role === 'student' && (
          <NavLink to="/become-vendor">Sell food</NavLink>
        )}

        {user ? (
          <>
            <span className="user-name">
              Hi, {user.displayName || user.email} ({role})
            </span>

            <button
              type="button"
              className="link"
              onClick={handleLogout}
            >
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header