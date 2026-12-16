# Relay · Electronics storefront

A React 19 and TypeScript portfolio project by [Arash Bastani](https://www.linkedin.com/in/arash-bastani), a front-end developer based in the Netherlands.

Explore a small electronics shop in English, place an order in euros, then switch roles to fulfil it. The standalone build runs on a static host. All data stays in your browser.

![Relay storefront with featured phone, category filters and product cards](docs/storefront.webp)

[**Live Demo — Explore Relay**](https://arash-ecommerce.netlify.app/)

## Try both sides of an order

1. Filter by category, search for a product or sort by price. Save a favourite with the heart button.
2. Add a product to your bag. Choose **Sign in to checkout** and **Try as customer**.
3. Choose **Checkout** and **Place demo order**. The prefilled address is fictional. Refresh to check the order history.
4. Choose **Profile → Sign out**, then **Sign in → Try as admin**. Mark the order paid and delivered, or edit the inventory.
5. Choose **Reset demo** in the footer to restore the initial catalog and accounts.

Use fictional details only. Registration, role checks and payment states are simulations. No money changes hands. Uploads are stored locally and limited to 300 KB per image.

## Run locally

Use Node.js 24 and npm. The default build needs no environment file, credentials or running API.

```sh
git clone --branch refactor/frontend-portfolio https://github.com/BastaniArash/E-commerce.git
cd E-commerce
npm ci
npm run dev
```

Open the local address printed by Vite. Use localhost or HTTPS for the browser cryptography APIs.

## Verify changes

```sh
npm run lint
npm run build
npx playwright install chromium
npm test
npm audit
```

Tests start a preview of the current production build on port 4173. Rebuild after source changes. On a Linux machine with compatible system Chromium, skip the browser download and run `CHROMIUM_PATH=/usr/bin/chromium npm test`.

The suite checks the mock API, keyboard navigation, storefront accessibility, mobile and desktop shopping journeys, account access, reviews and inventory changes. GitHub Actions also packages the verified build as `relay-storefront`.

## Deploy on Netlify

Import this repository and select **refactor/frontend-portfolio** as the deploy branch. Keep the project root as the base directory. The checked-in Netlify configuration selects Node 24, forces demo mode, builds with `npm run build` and publishes `dist`. No secrets are required. Enable continuous deployment for this branch if desired.

After deployment, refresh `/products/1` directly and complete the order walkthrough. For another HTTPS host, publish the contents of `dist` at the site root and rewrite unknown routes to `/index.html` with status 200.

See [Technical notes](docs/architecture.md) for mode selection, data flow, trade-offs and coverage limits.

[GitHub](https://github.com/BastaniArash) · [LinkedIn](https://www.linkedin.com/in/arash-bastani)
