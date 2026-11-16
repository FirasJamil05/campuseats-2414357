# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
   Imperative UI means we manually write code to change elements on the screen. Declarative UI in React means we describe what the UI should look like, and React automatically updates it when data changes.

2. Why must a component name start with a capital letter?
   React uses capital letters to identify custom components. Lowercase letters are treated as normal HTML elements, such as <div> or <p>.

3. What does a fragment <>...</> do, and why not just use a <div>?
   A fragment allows us to group multiple elements without adding an extra HTML element. Unlike a <div>, it keeps the HTML structure cleaner and avoids unnecessary elements.

4. Name one benefit of splitting the UI into small components.
   Small components make the code easier to understand, manage, and reuse. They also make it easier to fix errors without affecting other parts of the UI.

# Week 6 Questions

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions 
   in your own code that run, and say why you never call setOrders yourself.

    When I click Place order, the CheckoutForm passes the checkout details to CartPage, where the handlePlaceOrder(details) function runs. This function calls await placeOrders(user, cart, details), which is defined in src/services/orders.js and groups the cart items by their item.vendorId before saving them to Firestore. The placeOrders() function creates order documents in the top level orders collection and saves them using await batch.commit(). After the order is saved successfully, handlePlaceOrder() calls clearCart() to empty the cart and navigate('/orders') to open the Orders page. On the Orders page, useMyOrders() calls subscribeToMyOrders(user.uid, ...), which uses Firestore's onSnapshot() to listen for the user's orders. The onSnapshot() callback calls setOrders(data), so I do not need to call setOrders manually because the Firestore listener updates the orders automatically.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

    The orders collection is at the top level because a student can place orders from different vendors and all these orders need to appear together on the My Orders page. The application can find the student's orders by using the studentUid field. Each order also stores a copy of vendorName, the item's name and its price to keep a record of the details at the time the order was placed. For example, if a vendor changes an item's name or price later, the old order will still show the original information. The application also keeps IDs such as vendorId and itemId for identification, but it does not depend only on IDs to display the order history.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

   My personal feature is Order Notes per Item. The note is saved in the orders/{orderId} document, inside the items array, using the note field for each item. The Firestore field path is orders/{orderId}.items[].note. In src/services/orders.js, the placeOrders() function saves the note using note: note ?? '' when creating each order item. In src/pages/OrdersPage.jsx, the following JSX expression reads item.note and displays the note only when it is not empty:
   {item.note?.trim() && (<p className="order-saved-note"><strong>Order note:</strong> {item.note}</p>)}
   This allows each menu item in an order to have its own note and the saved note appears under the correct item on the Orders page.