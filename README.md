# Mobile Glow — website studio

A showcase of twenty website directions for [mobileglow.ca](https://mobileglow.ca), Toronto's mobile beauty and spa. It lets you click through every concept, react to what you like and build a website brief from your picks.

## What's inside

| Concept | Look | How it brings in more | Pages |
|---|---|---|---|
| 01 Atelier | Editorial luxury, espresso and sand | Sells the high-ticket menu | Home, Menu, Brows & PMU, Bridal, Book |
| 02 Ritual | Soft peach, arches, serif capitals | Monthly Glow Club membership | Home, Ritual menu, Glow Club, Bridal journey, Book |
| 03 Glow Match | Dark with lilac face-mapping | Quiz-led guided selling | Home, Quiz, Your plan, All services, Book |
| 04 Glow Shop ★ | Lilac online-store style | Visit cart with add-ons and gift cards | Home, Shop, Gift cards, Saved, Bag |
| 05 Glow Squad ★ | Bold espresso and blush | Group and event bookings | Home, Squad, Bridal, Office, Quote |
| 06 Glow Lines ★ | Toronto transit-map style | Local search and same-week bookings | Home, Departures, Price board, Map, Ticket |

★ Rebuilt phone-first as apps (`concepts/<id>/app.html`): tab bars, sheets you drag to close, booking in a few taps. The original desktop pages are still in each folder.

### Batch 2 — made for her, built for her phone

| Concept | What it speaks to | Screens |
|---|---|---|
| 07 Her Hour | Permission to rest: a permission slip, a rest menu sorted by feeling, gifts for the women who never stop | Home, Rest menu, Your hour, Gift, About |
| 08 Main Character | Her big moments: stories, a countdown plan that works backwards from the date, a lookbook | Stories, Moments, Countdown, Lookbook, Book |
| 09 At Ease | Comfort and trust: a visit walkthrough, a comfort card (quiet or chatty, scent-free, hair texture, access) attached to bookings | Home, Your visit, Comfort, Services, Book |
| 10 Glow Circle | Her people: everyone picks their own services, choose who pays, chip in for a gift, circle perks | Home, Circle, Chip in, Perks, Book |

### Batch 5 — the revenue engine

Built from research on memberships, deposits, shoppable video and bridal booking flows (sources on the showcase's Playbook page, which also has an interactive “what a $1M month takes” model).

| Concept | What it does for the business | Screens |
|---|---|---|
| 17 Glow Club | Membership that turns a monthly fee into more credit (suggested tiers), a holographic member card that tilts, an honest fit finder, credit applied at booking, gift credit, pause or cancel | Club, Fit finder, Card, Book, Gift |
| 18 Glow Now | Live-style map of open times by neighbourhood, one-tap 10-minute hold with a deposit, quiet-time pricing (suggested), day-of arrival tracker with rating and rebook, waitlist | Now, Week, Hold, Track, Waitlist |
| 19 Glow Reels | Full-screen swipe-up feed of looks with a Book button on every reel, double-tap to save, explore grid, “complete the look” bundle (suggested) | Reels, Explore, Saved, Looks |
| 20 Bridal Studio | Party builder with live total and artist count, proposal document with terms, share link that opens the exact proposal, e-sign and deposit, minute-by-minute morning per artist | Start, Party, Proposal, Sign, Morning |

### Batch 4 — feel the visit before you book it

| Concept | What it does for the business | Screens |
|---|---|---|
| 14 The Arrival | The visit as one evening you scroll through: the sky turns to lamplight, ring the doorbell and the door opens, the mirror moment. Prep checklist that fits what she booked, a gift that seals into an envelope, a “please disturb” door-hanger confirmation | The evening, Menu, Prep, Gift, Book |
| 15 Concierge | Booking as a text conversation: quick replies, photos, typing dots, a receipt. Tap any answer to change it and later answers are kept. Leave halfway and it says “welcome back” | Chat, Menu, Looks, FAQ, Visits |
| 16 Glow Vanity | An illustrated vanity: every item opens its services, + flies into her kit bag, mirror bulbs light up, and a time-back calculator puts a number on the convenience | Vanity, Menu, Kit, Time back, Book |

### Batch 3 — get found, get booked, get shared

Built from the growth playbook (`#/playbook` in the showcase): what Glamsquad, Priv, Soothe, Zeel, Secret Spa, LeSalon and Blys do to win and keep clients, styled after App Store screenshot sets.

| Concept | What it does for the business | Screens |
|---|---|---|
| 11 Glow Crush | Swipe real looks, get matched to a service and artist, give $20 / get $20 referral code (suggested) | Home, Find, Match, Refer, Book |
| 12 Glow Rhythm | Self-care calendar: what's due, events with suggestions, standing visits, a stamp card that unlocks row by row, Glo the mascot | Today, Plan, Rhythms, Glow card, Book |
| 13 Glow Wall | Polaroid wall of real looks, a neighbourhood map of recent sessions, saved looks for the artist, make-and-share your own polaroid | Wall, Around, Saved, Make, Book |

The phone-first concepts (batches 2 and 3, and the three rebuilt ones) are single-page web apps (`concepts/<id>/app.html`, screens in the URL hash) designed at iPhone size first: sticky header, bottom tab bar, bottom sheets, safe-area aware, no side-scrolling, and they keep what she picked between screens. On desktop they show as a centred phone-width app.

Every page works: calculators, the quiz, carts, booking forms and checks. Prices and policies come from the live site. Photos come from @mobileglow.to and the current site.

## Design rules

`DESIGN.md` lists the design skills used on this project, in order, and the rules every screen follows. `python3 scripts/audit.py` checks every app screen at 320, 375 and 430 px for sideways overflow and console errors.

## How the picks work

1. **Concepts**: open a concept and switch between its 5 pages on phone, tablet or desktop.
2. **Your take**: give it a star rating and a favourite, react to its look, type, layout and wording, keep or skip each page, tick the features you want and add notes.
3. **Compare**: puts all your reactions side by side, best fit first.
4. **Your site**: choose a base style (you can borrow colours and type from other concepts), the pages and whose layout to use, the features, and what content you still need. The brief updates as you go.

Picks save automatically in the browser (`localStorage`). To send them to someone else, use **Copy share link** on the *Your site* page. The link holds every pick, and opening it loads them on any device. You can also copy the brief, download it as Markdown, or email it.

## Run it locally

No build step and nothing to install.

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to Vercel

1. In Vercel, choose **Add New → Project** and import `originplayground/Mobile-glow`.
2. Set Framework Preset to **Other**, leave the Build Command empty and keep the Output Directory as the project root.
3. Deploy. Every push to `main` redeploys.

## Structure

```
index.html            showcase app (hash routes: #/, #/c/<concept>/<page>, #/compare, #/build)
assets/app.js         app logic: routing, picks, share links, brief
assets/app.css        app styles
assets/concepts.js    concept data: pages, palettes, features, page types
assets/photos/        photos from Instagram and the site
concepts/<id>/*.html  the 30 batch-1 pages
concepts/<id>/app.html  the 4 batch-2 phone-first apps (hour, moment, ease, circle)
concepts/shared/      shared menu data, helpers and app shell for batch 2
assets/thumbs/        screenshot thumbnails used on the home page
runtime/dc-runtime.js tiny renderer that runs the concept pages (templates, state, events)
```

### Editing a concept page

Each page has its markup inside `<x-dc>…</x-dc>`, using `{{holes}}`, `<sc-for list="{{items}}" as="item">` and `<sc-if value="{{flag}}">`. Its logic sits in `<script type="text/x-dc">` as `class Component extends DCLogic { state = {…}; renderVals() { return {…}; } }`. Handlers are written as `onClick="{{fn}}"` and `onChange="{{fn}}"`, and `this.setState()` re-renders the page. Tweakable defaults are in `data-props`, and you can override them in the URL, for example `concepts/ritual/Club.html?discount=15`.

## Placeholders still to fill

Batch 1 pages were checked at 320, 375, 390 and 430 px wide with no side-scrolling. Real reviews, service durations, deposit and cancellation terms, membership terms and group rates are marked `[in brackets]`. Memberships, group discounts and bundles are suggestions built from the real menu prices. The Glow Lines times board uses sample data until it's connected to a real calendar.
