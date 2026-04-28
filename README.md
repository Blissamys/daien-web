# Daneenon Independent Station (Next.js + Tailwind CSS)

Production-ready front-end for:
- Homepage (Level 1)
- Product Detail Page (Level 2.5)

Design and UX goals implemented:
- High-end minimalist home medical style
- Soft sky blue + warm milk white palette
- Inter font with comfortable line height for elderly users
- Gentle scroll fade-in animations
- Smooth image carousel transitions
- FAQ accordion fold/unfold
- Fixed top "Buy Now" conversion bar
- GDPR consent popup
- CE/FDA compliance statement and product disclaimer
- Stripe payment button placeholder for direct integration

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build Check

```bash
npm run build
npm start
```

## Deploy to Vercel (Beginner Friendly)

1. Create a GitHub account (if you don't have one).
2. Create a new repository and upload this project code.
3. Go to [https://vercel.com](https://vercel.com), sign in with GitHub.
4. Click **Add New...** -> **Project**.
5. Select the repository that contains this project.
6. Keep default settings:
   - Framework Preset: Next.js
   - Build Command: `next build` (auto-filled)
   - Output: default
7. Click **Deploy**. Wait 1-2 minutes.
8. After success, Vercel gives you a live URL.

### Bind Your Own Domain

1. In your Vercel project, open **Settings** -> **Domains**.
2. Enter your domain (for example: `www.yourdomain.com`) and click **Add**.
3. At your domain provider (GoDaddy/Namecheap/Cloudflare), add the DNS records shown by Vercel.
4. Wait for DNS propagation (usually a few minutes to a few hours).
5. Refresh Vercel domain page until it shows **Valid Configuration**.

Your website is now live.

## Stripe Checkout (Now Wired)

The Stripe flow is already connected with a secure server route:
- API route: `src/app/api/stripe/checkout/route.ts`
- Checkout button: `src/components/spec-selector.tsx`

### 1) Create Stripe products and prices

1. Sign in to [Stripe Dashboard](https://dashboard.stripe.com/).
2. Go to **Product Catalog** and create:
   - Daneenon Portable Bed Bath Machine - Standard Set
   - Daneenon Portable Bed Bath Machine - Care Plus Set
3. For each product, create a one-time price.
4. Copy each **Price ID** (looks like `price_xxx`).

### 2) Configure environment variables

Use `.env.example` as reference. In Vercel project settings, add:
- `STRIPE_SECRET_KEY` = your Stripe secret key (`sk_live_...` for production)
- `STRIPE_PRICE_STANDARD` = Price ID for Standard Set
- `STRIPE_PRICE_CARE_PLUS` = Price ID for Care Plus Set
- `STRIPE_WEBHOOK_SECRET` = webhook signing secret from Stripe (`whsec_...`)

For local testing, create `.env.local` with the same keys.

### 3) Redeploy and test

1. In Vercel, trigger a redeploy after env vars are added.
2. Open `/product`.
3. Select specification and click **Pay with Stripe**.
4. You should be redirected to Stripe Checkout.
5. After payment/cancel, user returns to `/product` with status prompt.

## Stripe Webhook (Payment Verification)

Webhook route is implemented at:
- `src/app/api/stripe/webhook/route.ts`

### Why this matters

Redirect success pages are not a trusted payment source.
The webhook is the trusted server-side signal confirming payment.

### Stripe dashboard setup

1. Open Stripe Dashboard -> **Developers** -> **Webhooks**.
2. Click **Add endpoint**.
3. Endpoint URL:
   - Production: `https://your-domain.com/api/stripe/webhook`
   - Local: use Stripe CLI forwarding (below).
4. Subscribe to event:
   - `checkout.session.completed`
5. Copy the webhook signing secret and set `STRIPE_WEBHOOK_SECRET`.

### Local webhook test (recommended)

1. Install Stripe CLI and login.
2. Start app:
   - `npm run dev`
3. In another terminal, forward events:
   - `stripe listen --forward-to localhost:3000/api/stripe/webhook`
4. Stripe CLI prints a webhook secret like `whsec_...`.
5. Put that value in `.env.local` as `STRIPE_WEBHOOK_SECRET`.
6. Trigger test checkout payment and watch terminal logs for:
   - `Paid order captured: ...`

## Real Order Storage + Email (Now Implemented)

Implemented files:
- `src/lib/order-store.ts` (Neon Postgres storage)
- `src/lib/email.ts` (Resend email sender)
- `src/app/api/stripe/webhook/route.ts` (payment verification + save + email)
- `src/app/api/orders/route.ts` (basic order list API)

### Required environment variables

Already listed in `.env.example`:
- `DATABASE_URL` (Neon/Postgres connection string)
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `ORDER_NOTIFICATION_EMAIL`

### Setup in 4 steps

1. Create a Neon Postgres database (or use existing Postgres).
2. Add `DATABASE_URL` in Vercel project environment settings.
3. Create a Resend account, verify your sending domain, then add:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL` (must use verified domain)
4. Redeploy project in Vercel.

### Behavior after payment

On `checkout.session.completed` webhook event:
1. Signature is verified by Stripe secret.
2. Paid order is inserted into `paid_orders` table.
3. Customer confirmation email is sent (if customer email exists).
4. Admin notification email is sent to `ORDER_NOTIFICATION_EMAIL` (if set).

### View saved orders

Call:
- `GET /api/orders`

Returns latest paid orders from database (up to 100).

## Admin Orders Dashboard

Now included:
- Login page: `/admin/login`
- Orders page: `/admin/orders`
- Launch readiness page: `/admin/launch`

### Password protection

Set environment variable:
- `ADMIN_DASHBOARD_PASSWORD`

The admin login API sets a secure HTTP-only cookie, and both:
- `/admin/orders`
- `/api/orders`
require authentication.

### How to use

1. Add `ADMIN_DASHBOARD_PASSWORD` in Vercel.
2. Redeploy.
3. Open `/admin/login`.
4. Enter password to access `/admin/orders`.

### Admin filters and CSV export

- Use `From` and `To` date fields on `/admin/orders` to filter order rows.
- Use keyword search (`q`) for Order ID or customer email.
- Use sort selector and pagination controls for large order volumes.
- Use rows-per-page selector (`10/25/50/100`) to adjust table density.
- Use column visibility toggles to show/hide Email, Amount, and Created At fields.
- Use quick presets: `Today`, `Last 7 Days`, `Last 30 Days`.
- Use auto-refresh toggle (30s interval) for near real-time monitoring.
- Last refresh timestamp is shown near the auto-refresh control.
- KPI cards now use full filtered dataset (all matched pages), not only current page.
- Click `Export CSV` to download filtered orders.
- Export endpoint: `/api/orders/export` (requires admin login cookie).
- Health endpoint: `/api/health` (returns launch readiness + DB connectivity status).

## Final Go-Live Runbook (10-15 minutes)

1. Open `/admin/launch` and ensure all required checks are PASS.
2. In Vercel, confirm required env vars are configured:
   - `STRIPE_SECRET_KEY`
   - `STRIPE_PRICE_STANDARD`
   - `STRIPE_PRICE_CARE_PLUS`
   - `STRIPE_WEBHOOK_SECRET`
   - `DATABASE_URL`
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
   - `ADMIN_DASHBOARD_PASSWORD`
3. In Stripe Dashboard, ensure webhook endpoint is:
   - `https://your-domain.com/api/stripe/webhook`
4. Redeploy production in Vercel.
5. Place a real/sandbox checkout order from `/product`.
6. Verify:
   - payment returns to `/product`
   - order appears in `/admin/orders`
   - customer/admin emails are received
7. Bind and verify custom domain HTTPS.
8. Keep `/api/health` monitored as post-launch heartbeat.
