import { Link } from 'react-router'
import { useMyOrders } from '../hooks/useMyOrders.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'

function OrdersPage() {
  // 1. At the top
  const { orders, loading, error, fromCache } = useMyOrders()

  if (loading) return <Loading />

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => window.location.reload()}
      />
    )
  }

  if (orders.length === 0) {
    return (
      <section>
        <h2 className="section-title">My Orders</h2>

        <p className="muted">
          No orders yet. <Link to="/">Browse vendors</Link>.
        </p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">My Orders</h2>
      
      {fromCache && <p className="cache-note">Saved copy from your last connection.</p>}

      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">

            <p className="cart-name">
              {order.vendorName} · pickup {order.pickupTime}
            </p>

            <p>
              <strong>Name:</strong> {order.studentName}
            </p>

            <p>
              <strong>Mahallah:</strong> {order.mahallah}
            </p>

            <ul className="order-items">
              {order.items.map((item) => (
                <li key={item.itemId}>
                  <span>
                    {item.name} × {item.qty}
                  </span>

                  <span>
                    RM {(item.price * item.qty).toFixed(2)}
                  </span>
                  {item.note?.trim() && (
                    <p className="order-saved-note">
                      <strong>Order note:</strong> {item.note}
                      {order.pending && <em> (Waiting to send)</em>}
                      </p>
                    )}
                </li>
              ))}
            </ul>

            <p className="muted">
              Placed{' '}
              {order.createdAt
                ? order.createdAt.toDate().toLocaleString('en-MY')
                : 'just now'}
            </p>

            <p className="price">
              RM {order.total.toFixed(2)}
            </p>

            <OrderStatus status={order.status} />
            
            {order.pending && (
              <p className="pending-note">
                Waiting to send: it will go automatically when you are online.
                </p>
              )}

            {order.status === 'Received' && (
              <OrderActions order={order} />
            )}

          </li>
        ))}
      </ul>
    </section>
  )
}

export default OrdersPage