# GalaGiving

## Run it
Node 24.12+. `npm install`, then `npm run dev`. Also: `npm test`, `npm run build`, `npm run preview`.

## Features
Charity hub home (quick donate, causes, countdown, how it works, fund allocation, stories, gallery, reviews, FAQ, newsletter), galas with search and filters, booking, causes, impact, volunteer and sponsor, accounts, dark mode.
Planned: dashboard, notifications, admin panel.

## New in this version
Dashboard with giving chart, QR demo tickets, PDF receipts, saved galas, reminders, confetti, animations and review slider.
Packages: motion, recharts, qrcode.react, jspdf, swiper, lucide-react, canvas-confetti. The dashboard and PDF code load only when needed (`lazy` and dynamic `import`).

## Explain it in an interview
- `main.jsx`: a table of URLs and which page each shows.
- `site.jsx`: layout, home, causes, impact and get involved.
- `pages.jsx`: gala and account screens. Search filters live in the URL, so a filtered view can be shared.
- `store.jsx`: React Context shares the user, orders and theme with every page, and saves orders and theme in localStorage.
- `lib.js`: plain functions (filtering, seats left), kept apart from the UI so they are easy to test.
- `data/galas.js`: sample data. Replace it, or load it from an API.

**Be honest about limits:** accounts and payments are handled differently: login is real Firebase Authentication, but bookings and donations are demos saved in the browser. No payment is taken.

## Firebase
Project `galagiving-hub`. In the console, Authentication must have Email/Password and Google enabled.
- `firebase.js` connects the app; `store.jsx` listens for login changes.
- Libraries: react-toastify (messages), sweetalert2 (confirm boxes), react-spinners (loading).

## Deploy
`npm run build`, then `npx firebase-tools login`. Test with `npx firebase-tools hosting:channel:deploy preview`, then go live with `npx firebase-tools deploy --only hosting`.
