# Thought process

## Design direction

The brief asked for something that doesn't look like a template, so I picked a store with a strong visual world: a salvage yard that sells space junk. Everything borrows from that world:

- **Hang-tags.** Product cards look like price tags, with a punched hole, a hard offset shadow and a heavy ink border. Nothing is rounded or soft.
- **Hazard stripes, used twice only.** On the header edge and on the free-delivery progress bar. Keeping it to those two places stops it becoming wallpaper.
- **Type.** Archivo at a condensed width and heavy weight for headings, regular width for body text.
- **Palette.** Ink navy, hull grey, signal yellow for actions, and a flare orange used only for discounts and errors.
- **Product art.** Generated SVG silhouettes in each product's colours, so the build has no image dependencies and loads instantly.

## Key decisions

1. **Vanilla JS, no framework.** The app is small enough to read in one sitting, deploys anywhere and has no build step. The cost is manual re-rendering, which I handled by re-rendering whole screens and updating only the parts that matter on the checkout form, so typing doesn't lose focus.
2. **One source of truth for money.** `T()` in `js/state.js` computes MRP, discount, coupon, delivery and payable. The bag, coupons and checkout screens all read it, so totals can't drift apart.
3. **Coupons are re-checked on every calculation.** If the bag changes and the coupon no longer qualifies, it's removed with a message. Minimums and free delivery both use the item total before the coupon, which I picked so a coupon can't push the order below the free-delivery line.
4. **Hash routing.** `#/bag`, `#/checkout` and so on mean refresh and the browser back button work without a router library.
5. **Persistence.** Bag and coupon are saved in `localStorage` inside try/catch. Card details are held in memory only and never written anywhere.
6. **Checkout validation.** The Pay button enables only when the chosen method is valid. Choosing a UPI app and typing a UPI ID clear each other. A `busy` flag blocks double taps. `fail@upi` exercises the failure and retry path.
7. **Accessibility basics.** Labelled inputs, visible focus, 44px tap targets, live regions for toasts and errors, native `<dialog>` for the variant picker, and reduced-motion support.

## Trade-offs

- Generated SVG art is quick and consistent but is not photography. Real images would sell the products better.
- Whole-screen re-rendering is simple but would not scale to a bigger app.
- Addresses added in checkout live in memory only.
- I skipped nice-to-haves like search, wishlist and saved cards to finish the must-haves first.

## What I'd improve with more time

- Unit tests for the pricing and coupon rules, since that is where the bugs hurt most.
- Real product photos with an image swipe, plus search and a wishlist.
- Saved (masked) cards, a delivery slot picker and remembering the last address.
- Rebuild in React or Svelte with typed state once the app grows past five screens.
- A screen-reader pass and stronger focus management when screens change.

## How AI was used

Claude (Anthropic's AI assistant) wrote the code from the brief. I directed the work, reviewed the result, tested each flow, and deployed it. The code is split into small files by screen so it is easy to follow, and I can walk through any part of it and explain the reasons behind these decisions on the review call.
