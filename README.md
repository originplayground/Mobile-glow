# Mobile Glow — website studio

A showcase of six website directions for [mobileglow.ca](https://mobileglow.ca), Toronto's mobile beauty and spa. It lets you click through every concept, react to what you like and build a website brief from your picks.

## What's inside

| Concept | Look | How it brings in more | Pages |
|---|---|---|---|
| 01 Atelier | Editorial luxury, espresso and sand | Sells the high-ticket menu | Home, Menu, Brows & PMU, Bridal, Book |
| 02 Ritual | Soft peach, arches, serif capitals | Monthly Glow Club membership | Home, Ritual menu, Glow Club, Bridal journey, Book |
| 03 Glow Match | Dark with lilac face-mapping | Quiz-led guided selling | Home, Quiz, Your plan, All services, Book |
| 04 Glow Shop | Lilac online-store style | Visit cart with add-ons and gift cards | Home, Menu, Service detail, Gift cards, Visit cart |
| 05 Glow Squad | Bold espresso and blush | Group and event bookings | Home, Group builder, Bridal party, Offices, Quote |
| 06 Glow Lines | Toronto transit-map style | Local search and same-week bookings | Home, Coverage, Times, Price board, Book |

Every page works: calculators, the quiz, carts, booking forms and checks. Prices and policies come from the live site. Photos come from @mobileglow.to and the current site.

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
concepts/<id>/*.html  the 30 concept pages
runtime/dc-runtime.js tiny renderer that runs the concept pages (templates, state, events)
```

### Editing a concept page

Each page has its markup inside `<x-dc>…</x-dc>`, using `{{holes}}`, `<sc-for list="{{items}}" as="item">` and `<sc-if value="{{flag}}">`. Its logic sits in `<script type="text/x-dc">` as `class Component extends DCLogic { state = {…}; renderVals() { return {…}; } }`. Handlers are written as `onClick="{{fn}}"` and `onChange="{{fn}}"`, and `this.setState()` re-renders the page. Tweakable defaults are in `data-props`, and you can override them in the URL, for example `concepts/ritual/Club.html?discount=15`.

## Placeholders still to fill

Real reviews, service durations, deposit and cancellation terms, membership terms and group rates are marked `[in brackets]`. Memberships, group discounts and bundles are suggestions built from the real menu prices. The Glow Lines times board uses sample data until it's connected to a real calendar.
