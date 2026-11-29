import {
  collection,
  doc,
  onSnapshot,
  writeBatch,
  query,
  where,
  addDoc,
  serverTimestamp,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Read all approved vendors
// Only vendors approved by an admin will be displayed.
export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('ownerUid', '==', uid)
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const vendor = snapshot.docs[0]
        ? { id: snapshot.docs[0].id, ...snapshot.docs[0].data() }
        : null

      onData(vendor)
    },
    onError,
  )
}

// Read all approved vendors
export function subscribeToVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', true)
  )

  return onSnapshot(
    q,
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

// Read one vendor
export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(
      snap.exists()
        ? { id: snap.id, ...snap.data() }
        : null
    ),
    onError,
  )
}

// Read vendor applications waiting for admin approval
export function subscribeToPendingVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', false)
  )

  return onSnapshot(
    q,
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

// Apply to become a vendor
export async function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

// Approve a vendor application
// Also change the applicant's role from student to vendor.
export async function approveVendor(vendor) {
  const batch = writeBatch(db)

  batch.update(doc(db, 'vendors', vendor.id), {
    approved: true,
  })

  batch.update(doc(db, 'users', vendor.ownerUid), {
    role: 'vendor',
  })

  await batch.commit()
}

// Open or close a vendor's shop
export async function setVendorOpen(vendorId, isOpen) {
  return updateDoc(doc(db, 'vendors', vendorId), {
    isOpen,
  })
}

// Add a menu item
export async function addMenuItem(vendorId, item) {
  return addDoc(
    collection(db, 'vendors', vendorId, 'menu'),
    item
  )
}

// Change menu item availability
export async function setItemAvailable(vendorId, itemId, available) {
  return updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    { available }
  )
}

// Delete a menu item
export async function deleteMenuItem(vendorId, itemId) {
  return deleteDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId)
  )
}

// Read menu items
// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({
        id: d.id,
        vendorId,
        ...d.data()
      }))),
    onError,
  )
}

// Copy vendors.json into Firestore
// Demo vendors are automatically marked as approved.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), {
      ...vendor,
      approved: true,
      ownerUid: null,
    })

    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }

  await batch.commit()
}