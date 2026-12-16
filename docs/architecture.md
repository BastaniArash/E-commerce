# Technical notes

## Two build modes

The previous demo shared the Persian interface, required login to start, returned empty order history and rejected mutations. Some checkout components contained fixed sample orders. The English demo now has a dedicated entry that uses live browser state from browsing through fulfilment.

| Configuration | Entry | Data |
| --- | --- | --- |
| No API URL, or VITE_APP_DEMO=true | src/demo/entry.tsx | Local Axios adapter |
| VITE_APP_BASE_URL set and demo flag absent | src/backend.tsx | Existing Persian interface and external REST API |

Vite selects the entry at build time. Restart Vite after editing environment files. All VITE variables are public. The backend build needs a compatible service with credentialed CORS and server-side authorization. Its legacy pages use Tailwind, React Hook Form, Swiper and Recharts. The standalone flow uses its own CSS and lazy-loads the admin module. The backend pages and demo have separate routing and storage conventions.

## Data flow

- `Store.tsx` owns the current snapshot, routing, notices and pending state. Search, category and sort are URL parameters. Product cards reserve space for images, defer offscreen loading and expose labelled keyboard controls.
- `Catalog.tsx`, `BagPage.tsx`, `Account.tsx` and `Admin.tsx` render the individual workflows. `model.ts` defines the account, catalog and order types, seed data and euro formatting.
- `client.ts` configures Axios and refreshes the snapshot after successful mutations. The demo adapter uses an isolated local storage record for each database version. It reads a fresh copy for each request and checks for intervening writes before saving.
- Storage keys are `relay.database.v1`, `relay.account`, `relay.saved` and `relay.bag`. Signing out clears the session, saved items and bag. Reset also clears the database. Changes in another tab trigger a reload.

## Mock API surface

| Area | Supported operations |
| --- | --- |
| Catalog | List, paginate, fetch by ID, list categories and resolve a category |
| Accounts | Register, authenticate, sign out, read and edit profile |
| Customers | Submit reviews, create orders, list own orders and retrieve an owned order |
| Inventory | Upload a local image, create, update and delete products |
| Administration | List, update and remove users, change roles, list orders, mark paid or delivered, calculate paid revenue and daily sales |

Order creation validates quantities against the remaining stock for each line. It uses catalog prices in integer cents, snapshots item details and saves the order and stock together. A failed line discards the entire request. Delivery requires recorded payment. Repeated payment updates preserve the first payment date.

## Limits and verification

This is a small, single-browser simulation. A user can edit local storage and impersonate a role. Password digests, the sample sign-ins and role checks are suitable only for demonstration. Use fictional addresses, passwords and images. Browser quotas limit the catalog, and simultaneous tabs do not have transactional isolation. A real service must handle sessions, authorization, input validation, durable stock reservations, image storage and payments.

Playwright runs API assertions against isolated in-memory storage and browser journeys against the production preview. Mobile checks use a 375-pixel Chromium viewport. The automated axe scan covers the catalog and selected WCAG A/AA rules. Screen readers, real mobile devices, Firefox, WebKit and the live external API require separate verification.

The CI workflow runs on pushes, pull requests and manual dispatch. High or critical npm advisories fail the job. The deployable artifact is produced only after checks pass. Netlify deployment is configured independently. For a release tied strictly to CI, deploy the successful workflow artifact through the host.
