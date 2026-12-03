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

# Week 7 Questions

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops  
   everyone else.
   
   allow update: if signedIn()
        && resource.data.studentUid == request.auth.uid
        && resource.data.status == 'Received'
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['pickupTime']);

   This rule allows a student to update their own order only when they are signed in. The condition resource.data.studentUid == request.auth.uid checks that the order belongs to the current student. The condition resource.data.status == 'Received' allows the update only when the order is still in the Received status. The last condition allows changes only to the pickupTime field. Therefore, students cannot change other order information such as food items, quantities or order notes. This protects the order information from unauthorised changes.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

   For the users collection, users can read their own profiles, while administrators can read all user profiles. Users can create their own profiles with the student role but only administrators can change user roles or delete profiles. For the vendors collection, everyone can read approved shops, while shop owners and administrators can also access their permitted vendor records. Shop owners can update their own shop information, while administrators can approve or delete shops. For the menu collection, everyone can read menu items but only the shop owner or an administrator can add, update or delete them. For the orders collection, students can read their own orders, vendors can read orders belonging to their shops and administrators can read all orders. Students can place their own orders and update the pickup time or cancel an order while its status is Received. Vendors can update the status of orders belonging to their shops.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

   Hiding vendor buttons in React is not enough because React only controls what users can see on the website. A student may still try to change a menu price by using browser developer tools or sending a request directly to Firebase. Therefore, the application needs security protection at the database level. Firestore Security Rules check every database request before allowing it. In my project, only the shop owner or an administrator can write to the menu collection. If a student tries to change a menu price, Firestore rejects the request because the student does not have the required permission. This protects the menu data even if someone tries to bypass the website interface.

# Week 8 Questions

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

   My Week 8 tests include checkout validation, MenuItemCard, ProtectedRoute and my Order Notes per Item feature. The checkout validation tests check whether a valid order is accepted, missing fields are reported and an invalid pickup time is rejected. These tests can catch mistakes in the checkout validation rules. The MenuItemCard tests check the food name, price, Add to cart button and sold-out button behaviour. The ProtectedRoute tests check that guests are redirected to the login page while signed-in users can access protected pages. My Order Notes tests check that normal notes are trimmed, spaces-only notes become empty strings and long notes are preserved. All 11 tests passed using npm run test:run.

2. Your deployment: the steps you ran, your live URL, and one problem you hit with its fix.

   First, I logged in to Firebase CLI and selected my existing Firebase project, campuseats-2414357. I initialized Firebase Hosting using dist as the public directory and enabled the single-page application rewrite to /index.html. Then, I added the deployment command to package.json and deployed my application using npm run deploy. My live website is https://campuseats-2414357.web.app. One problem I faced was that the CampusEats heading and navigation links were too close together on my phone. I fixed this by adding responsive CSS for mobile screens and redeployed the application. After deployment, I tested the /orders and vendor page links, and both loaded successfully without a 404 error.

3. One decision from Weeks 5–8 you would make differently now, and why.

   One decision I would make differently is to write automated tests earlier when developing my CampusEats application. Previously, my checkout validation logic was inside CheckoutForm.jsx, and my order note processing was part of the order placement code. In Week 8, I moved these functions into separate JavaScript files so they could be tested independently. If I had separated the logic and written tests earlier, I could have found mistakes sooner. This would also make my code easier to understand, maintain and improve in future weeks.