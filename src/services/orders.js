import { collection, doc, onSnapshot, query, where, serverTimestamp, writeBatch, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../firebase.js'
import { prepareCartLinesForOrder } from '../features.js'
export const STATUSES = ['Received', 'Preparing', 'Ready', 'Collected']

// One order per vendor in the cart, all in a single batch.
// Place one order for each vendor
export function placeOrders(user, cart, details) {
  const byVendor = new Map()
  for (const line of cart) {
    const lines = byVendor.get(line.item.vendorId) ?? []
    byVendor.set(line.item.vendorId, [...lines, line])
  }

  const batch = writeBatch(db)
  for (const [vendorId, lines] of byVendor) {
    const ref = doc(collection(db, 'orders'))
    // Prepare cart items and trim their order notes.
    const orderLines = prepareCartLinesForOrder(lines)
    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,
      vendorId,
      vendorName: lines[0].item.vendorName,
      vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,
      items: orderLines.map(({ item, qty, note }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
        note,
      })),
      total: lines.reduce((sum, { item, qty }) => sum + item.price * qty, 0),
      status: 'Received',
      createdAt: serverTimestamp(),
    })
  }
  
  return batch.commit()
}

// Newest first. An order still waiting to send has no server time yet,
// so we treat it as "now" and it goes to the top.
function newestFirst(orders) {
  return orders.sort(
    (a, b) =>
      (b.createdAt?.toMillis?.() ?? Date.now()) -
      (a.createdAt?.toMillis?.() ?? Date.now())
  )
}

// Listen to orders where one field equals one value.
// includeMetadataChanges: run again when a queued write reaches the server.
// fromCache = this copy is from the last visit.
function subscribeWhere(field, value, onData, onError) {
  const q = query(collection(db, 'orders'), where(field, '==', value))

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (s) =>
      onData(
        newestFirst(
          s.docs.map((d) => ({
            id: d.id,
            ...d.data(),
            pending: d.metadata.hasPendingWrites,
          })),
        ),
        s.metadata.fromCache,
      ),
    onError,
  )
}

// Read orders belonging to one student
export function subscribeToMyOrders(uid, onData, onError) {
  return subscribeWhere('studentUid', uid, onData, onError)
}

// Change pickup time
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(
    doc(db, 'orders', orderId),
    { pickupTime }
  )
}

// TODO 5: Cancel order
export function cancelOrder(orderId) {
  return deleteDoc(
    doc(db, 'orders', orderId)
  )
}

// Read orders belonging to one vendor
export function subscribeToVendorOrders(ownerUid, onData, onError) {
  return subscribeWhere('vendorOwnerUid', ownerUid, onData, onError)
}

// Update order status
export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, 'orders', orderId), { status })