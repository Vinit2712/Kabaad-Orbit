# Thought process

## What I wanted it to look like

The brief said not to make something that looks like every other AI dashboard, so I picked a store with its own look: a salvage yard that sells space junk. Product cards are styled like hang-tags, with a hole punched in the corner and a hard shadow. The yellow-and-black hazard stripe only shows up in two places, the header and the free-delivery bar, so it doesn't take over the page. Headings use a heavy, condensed Archivo. Colours are navy, grey and yellow, and orange is kept for discounts and errors.

I didn't use photos. The product images are simple SVG shapes in each product's colours. It loads fast and looks consistent, but real photos would sell the products better.

## Decisions I made

- **Plain HTML, CSS and JavaScript.** No framework or build step. The app is small, so I wanted it easy to read, easy to deploy and easy to explain line by line. The downside is that I redraw screens by hand instead of letting a framework do it.
- **All the money maths is in one function**, `T()` in `js/state.js`. The bag, coupons and checkout screens all use it, so the totals can't disagree with each other.
- **Coupons get re-checked every time the total is calculated.** If someone removes an item and drops below the minimum, the coupon is taken off and they get a message. I measure both the coupon minimum and free delivery on the item total before the coupon, so a coupon can't push an order under the free-delivery line.
- **The bag survives a refresh** using localStorage, and the screens use hash routes like `#/bag`, so refresh and the back button work. Card details are never saved anywhere.
- **Checkout:** the Pay button stays disabled until the chosen method is valid, and a flag stops double taps. Typing `fail@upi` as the UPI ID shows a failed payment so you can test the retry.
- **Accessibility basics:** labelled inputs, visible focus, big tap targets, and the variant picker uses the built-in dialog element.

## Trade-offs

I focused on the must-haves and skipped search, wishlist and saved cards. Addresses added at checkout are lost on refresh. There are no automated tests yet.

## What I'd do next

First, unit tests for the pricing and coupon rules, because that's where a bug would cost the most. Then real product photos with image swipe, search and a wishlist, saved cards and a delivery slot picker. If the app grew, I'd move it to React or Svelte.

## How I used AI

I built this with Claude. It wrote the code from the assignment brief. I gave it the brief, picked the direction, tested the full flow myself, and put it on GitHub and Vercel. I split the code into small files, one per screen, so it's easy to follow, and I can walk through any part on the review call.

