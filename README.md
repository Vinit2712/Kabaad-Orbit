# Kabaad Orbit

A five-screen mock shopping flow for a store that sells salvaged space junk: **listing → bag → coupons → checkout → success**. Built for the Quickeee Software Development Intern engineering assignment. There is no backend and every payment is mocked.

- Live: https://kabaad-orbit.vercel.app
- Demo video (1–2 min): https://drive.google.com/file/d/1rOn8y1LrGJgyYN8hr_LoJ4v4IcKdXKbe/view?usp=sharing
- Write-up: [docs/THOUGHT_PROCESS.md](docs/THOUGHT_PROCESS.md)

## How this was built (AI disclosure)

I built this with heavy AI assistance. Claude (Anthropic's AI assistant) wrote the code from the assignment brief. I gave it the brief, directed the work, reviewed the result, tested the flows, and deployed it. The brief allows AI tools as long as I can explain every line, so [docs/THOUGHT_PROCESS.md](docs/THOUGHT_PROCESS.md) explains the key decisions, and I'm happy to walk through any part of the code on the review call.

## Stack

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies. The only external request is the Archivo font from Google Fonts, with system fonts as the fallback. Product images are generated SVG shapes, so there are no image downloads.

## Run it

Open `index.html` in a browser. Or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

To deploy, drag the folder onto [Netlify Drop](https://app.netlify.com/drop), or import the repo in Vercel as a static site (no build command, output directory `.`).

## What's in it

| Screen | Highlights |
|---|---|
| Listing | 12 products with brand, price, struck-through MRP and discount %. Sort by price (both ways) and discount. Filter by category and price. Variant picker before adding. Live bag count. Skeleton loading and empty state. |
| Bag | Quantity stepper, change variant, remove with undo. Price breakdown, free-delivery progress ("Add ₹X more"), savings highlight, applied coupon with remove, empty state. |
| Coupons | 6 coupons (flat and percentage with cap), split into Available and Unavailable with the reason, "Best offer" tag, manual entry with clear errors, copy code, expandable terms. One coupon at a time. |
| Checkout | Saved address with change and add-new. UPI (apps and ID validation), card (grouped digits, expiry, CVV, Visa/Mastercard/RuPay detection), net banking (quick picks and full list), cash on delivery under ₹5,000. Sticky order summary. Pay button shows the amount and is disabled until valid. Processing state with double-tap blocked. |
| Success | Animated confirmation, order ID, amount, method, date and time, items, estimated delivery. "Continue shopping" clears the bag. |

Also: money in Indian format (₹12,499), bag and coupon survive a refresh, footer always visible, keyboard-friendly forms with visible focus, 44px tap targets, reduced-motion support.

## Try these

- **Failed payment:** choose UPI and enter `fail@upi`, then retry.
- **COD limit:** add enough to pass ₹5,000 and the cash on delivery option is disabled.
- **Card brands:** numbers starting with `4` are Visa, `51`–`55` Mastercard, `60`, `65`, `81`, `82` or `508` RuPay. Any 16 digits, a future MM/YY, a 3-digit CVV and a name are accepted. Nothing is stored or sent.
- **Coupons:** `SPACE15` needs ₹999, `WELCOME200` needs ₹1,499, `LAUNCH500` needs ₹3,999. `DIWALI100` is expired on purpose.

## Money rules

- Item total = sum of selling prices after product discounts.
- Coupon minimums and free delivery are both checked against the item total before the coupon.
- Free delivery above ₹999, otherwise ₹49.
- Amount payable = item total − coupon + delivery.
- Every screen reads totals from one function (`T()` in `js/state.js`), and a coupon that stops qualifying is removed automatically.

## Project structure

```
index.html        page shell and script order
css/styles.css    design tokens and all styles
js/data.js        products, coupons, mock addresses
js/utils.js       formatting, validators, toast, product art
js/state.js       bag, coupon, pricing (single source of truth)
js/listing.js     screen 1
js/bag.js         screen 2
js/coupons.js     screen 3
js/checkout.js    screen 4
js/success.js     screen 5
js/app.js         events and hash router
docs/             write-up
```

## Known limitations

No search or wishlist. Addresses are not saved across refreshes. No automated tests yet. See the write-up for what I'd do next.

## Screenshots

| Screen | Mobile | Desktop |
|---|---|---|
| Listing | ![](docs/screenshots/1-listing-mobile.png) | ![](docs/screenshots/1-listing-desktop.png) |
| Bag | ![](docs/screenshots/2-bag-mobile.png) | ![](docs/screenshots/2-bag-desktop.png) |
| Coupons | ![](docs/screenshots/3-coupons-mobile.png) | ![](docs/screenshots/3-coupons-desktop.png) |
| Checkout | ![](docs/screenshots/4-checkout-mobile.png) | ![](docs/screenshots/4-checkout-desktop.png) |
| Success | ![](docs/screenshots/5-success-mobile.png) | ![](docs/screenshots/5-success-desktop.png) |
