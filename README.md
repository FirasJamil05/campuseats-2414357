# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Vendors Used
1.My Vendor (Firas) (2414357)
2.Faiz's Vendor (2412663)
3.Nazhan's Vendor (2415805)
4.Example Vendor

## Live
https://campuseats-2414357.web.app

## Offline behaviour
| Request | Handled by | Strategy | Why |
|---|---|---|---|
| App shell (HTML, JS, CSS) | Precache | Precache | Opens instantly, offline |
| Page URLs (/, /vendor/:id) | navigateFallback | index.html | These pages are not real files. The worker returns index.html and React Router shows the right page, even offline |
| /__/auth/ (Google sign-in) | Denylist | Network only | Google sign-in needs the internet, so the worker must not answer it with index.html |
| Menu photos (links) | menu-images | CacheFirst | A photo rarely changes, so loading the saved copy is faster and saves mobile data. Up to 60 photos are kept for 30 days |
| Firestore data | Firestore local cache | IndexedDB + write queue | Menus and orders load from the saved copy, offline writes wait and send on reconnect |
| Auth (log in, register) | Not the worker | Network only | Only the server can check a password, so the buttons are disabled offline |

## Order Notes per Item: why no cache rule
An order note is text that the student types, not a file that the app downloads, so the service worker has nothing to cache. While the student is still in the cart, the note is saved in localStorage together with the cart, using a separate key for each user (`campuseats-cart-<uid>`), so it is still there after a refresh. When the order is placed, the note is saved inside the order in Firestore, and offline access to that data is Firestore's job (Week 11).

## Offline checklist
- [✅] Visit home and one vendor online, go offline, reload: menus show
- [✅] Place an order offline: the cart empties and "Waiting to send" shows
- [✅] Reconnect: the label disappears and the order is in the Firestore console
- [✅] Offline, Log in and Register are disabled with a message
- [✅] Vendor adds a menu item offline: it syncs when back online
- [✅] My feature: an order note written offline shows "(Waiting to send)", then syncs