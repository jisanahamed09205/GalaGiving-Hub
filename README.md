# GalaGiving

## Run it

Node 22.22+. `npm install`, then `npm run dev`. Also: `npm test`, `npm run build`, `npm run preview`.

## Features

Charity hub home (quick donate, causes, countdown, how it works, fund allocation, stories, gallery, reviews, FAQ, newsletter), galas with search and filters, booking, causes, impact, volunteer and sponsor, accounts, dark mode.
Planned: dashboard, notifications, Google sign-in, admin panel.

## Explain it in an interview

- `main.jsx`: a table of URLs and which page each shows.
- `site.jsx`: layout, home, causes, impact and get involved.
- `pages.jsx`: gala and account screens. Search filters live in the URL, so a filtered view can be shared.
- `store.jsx`: React Context shares the user, orders and theme with every page, and saves them in localStorage.
- `lib.js`: plain functions (filtering, seats left), kept apart from the UI so they are easy to test.
- `data/galas.js`: sample data. Replace it, or load it from an API.

**Be honest about limits:** login and payments are simulated in the browser. Passwords are salted and hashed, but a real product needs a server.
