# Gbewa — Website & Restaurant Management Dashboard

> **Status: Archived & Open-Sourced.** Gbewa is no longer under active development. The production `amalgbewa.com` deployment, backend, and Firebase project have been deactivated. This repository is published as-is as a technical writeup and honest artifact of a 300+ hour software engineering and startup journey.

**Gbewa** (*"bring it here"* in Yoruba) was a registered on-demand delivery business in Nigeria, built for **Ilorin** under `amalgbewa.com` (because `gbewa.com` was already taken by an apparently inactive delivery app).

### The Gbewa Ecosystem
| Component | Stack | Repository |
| :--- | :--- | :--- |
| **Website & Restaurant Dashboard** *(this repo)* | Next.js, React 19, TanStack React Query, Tailwind CSS v4, Radix UI, Firebase | https://github.com/AMuh2020/delivery_app_website |
| **Customer App** | Flutter (`Provider`, `go_router`, Google Maps, WebSockets, Paystack WebView) | https://github.com/AMuh2020/delivery_app |
| **Driver App** | Flutter (live GPS streaming, WebSocket dispatch, background service) | https://github.com/AMuh2020/delivery_driver_app |
| **Backend API & Realtime** | Django, DRF, Channels (Daphne), Redis, PostGIS (hosted on GCP `e2-micro) | https://github.com/AMuh2020/deliveryapp_backend |

---

## Story & Context

This web app served two roles for Gbewa during the summer 2025 push (10 hours/day, 300+ hours total across the ecosystem, documented near-daily for ~100 days on [Instagram @amalworks_24](https://www.instagram.com/amalworks_24/), plus a [near-complete walkthrough video](https://youtu.be/ncC6IVU64_w?si=Qakn-0Xl3Q_lhY2o) and a [market retrospective](https://www.youtube.com/watch?v=A7OFNgGTpsY)):
1. **Public landing & beta sign-up site** (`amalgbewa.com`) with app screenshots, privacy policy, and terms of service.
2. **Restaurant Management Dashboard** (`/restaurant/*`) where partner restaurants could accept/reject incoming orders, mark food as preparing/ready, manage menus and option choices (`is_default`, add-ons), and configure restaurant settings.

**Why it moved from Docker to Vercel:** Originally, `delivery_app_website` was containerized (`Dockerfile.nextjs`) to run alongside Django, PostGIS, Redis, and Celery on a single **GCP `e2-micro`** VM. Building and serving Next.js on an `e2-micro` quickly became a memory bottleneck, so the frontend was moved to **Vercel** while the backend stayed on GCP.

**Operational reality:** Even after getting verbal confirmation from a local restaurant in Ilorin and manually entering their menu into Gbewa, training non-technical restaurant staff to reliably keep a browser tab open and accept incoming orders in real time turned out to be one of the biggest operational hurdles.

---

## Technical Writeup: Key Engineering Learnings

### 1. Hooks & Browser Push Notifications (`useFirebaseNotifications`, `useAutoReload`)
Keeping a restaurant dashboard live in a browser without missed orders is deceptively tricky:
- **Service worker readiness:** Getting Firebase Cloud Messaging web push working reliably required switching `public/firebase-messaging-sw.js` to Firebase compat libraries (`343b964`), tracking service worker registration readiness (`48dca66`), and pairing foreground notifications with an in-app `NotificationToast` + React Query cache invalidation (`bd1eb6f`).
- **Stale tabs & inactivity (`useAutoReload`):** Restaurant tablets/laptops often sit idle for hours, silently dropping connections or going stale. Adding a custom `useAutoReload` hook (`1fb5505`) integrated into `RestaurantQueryProvider` kept the orders view fresh without manual refreshes.

### 2. Order State Machine on the Vendor Side
The dashboard mirrors the backend's 8-state order lifecycle, filtering out pre-confirmation `ORDER_CREATED` drafts (`33759f4`) so kitchen staff only see actionable orders (`PENDING` → accept → `PAID` → `PREPARING` → `READY` → handoff to driver).

### 3. API Compatibility Note
In late 2025 / early 2026, the backend and mobile apps began an experimental refactor from restaurant-only (`restaurants`) to multi-vertical (`businesses` + `catalog`). This web dashboard was frozen prior to that migration and still targets the original Restaurant API endpoints.

---

## Running Locally (Reference Only)

All original Firebase credentials have been scrubbed.

1. Copy `.env.local.example` to `.env.local` and fill in your local `NEXT_PUBLIC_API_URL` and Firebase web config.
2. Update `public/firebase-messaging-sw.js` with your Firebase config if testing background web push.
3. Install dependencies and run the dev server:
   ```bash
   npm install
   npm run dev
   ```

---

## License

Released under the [MIT License](LICENSE).
