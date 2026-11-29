import { useSubscription } from '../hooks/useSubscription.js'
import {
  subscribeToVendorOrders,
  updateOrderStatus,
  STATUSES,
} from '../services/orders.js'

function VendorOrders({ ownerUid }) {
  const { data: orders } = useSubscription(
    subscribeToVendorOrders,
    [ownerUid],
    []
  )

  const active = orders.filter(
    (o) => o.status !== 'Collected'
  )

  return (
    <div className="card">
      <h3>Incoming orders ({active.length})</h3>

      <ul className="cart-list">
        {active.map((order) => {
          // TODO 3: Find the next order status
          const next = STATUSES[STATUSES.indexOf(order.status) + 1]

          return (
            <li key={order.id} className="cart-line">
              <p className="cart-name">
                {order.studentName} · {order.pickupTime}
              </p>

              <div className="muted">
                {order.items.map((item) => (
                    <div key={item.itemId}>
                        <p>
                            {item.qty}× {item.name}
                            </p>
                            
                            {item.note && (
                                <p>
                                    Order Note: {item.note}
                                    </p>
                                )}
                                </div>
                            ))}
                            </div>

              <p className="tag">{order.status}</p>

              {next && (
                <button
                  className="btn btn-small"
                  onClick={() => updateOrderStatus(order.id, next)}
                >
                  Mark {next}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default VendorOrders