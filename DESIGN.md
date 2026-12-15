# Mobile Glow — design rules

How every concept in this repo is built. Adapted from the Fitui workflow (originplayground/Fitui) for a phone-first beauty booking site. Read this before adding or changing a concept.

## Who it's for

Women in Toronto and the GTA booking hair, makeup, nails, massage, brows and facials at home — mostly from an iPhone, often in a spare five minutes. The site has one job: turn "I'd love that" into a booking request, then into a second visit and a referral.

## Design skills to use (in this order)

| Step | Skill | What it decides |
| --- | --- | --- |
| 1. Study | `mobbin:search` or `appllama-usage` (when connected), plus the growth playbook (`#/playbook`) | Which proven pattern this screen copies the *skeleton* of |
| 2. Direction | `impeccable`, `frontend-design` | Palette, type, layout — one point of view per concept |
| 3. Native feel | `mobile-native`, `appllama-app-design-skill` | Viewport, safe areas, tap feedback, tab bar, sheets, one-way doors |
| 4. Detail | `emil-design-eng`, `apple-design` | Press states, curves, sheet physics, type tracking |
| 5. Motion | `animate`, `gestures`, `choreograph` | Whether to animate, springs for anything a finger touches |
| 6. Words | `ux-writing` | One label per intent, specific errors, no filler |
| 7. Break it | `break-ui`, `accessibility-audit` | Long names, empty states, 320 px, contrast, 44 pt targets |
| 8. Review | `design-critique` | Heuristic pass before it ships |

## Hard rules (all concepts)

**Phone first.** Design at 390 × 844, test at 320, 375 and 430. No sideways scroll, ever (`scripts/audit` checks).

**Native fidelity**
- `viewport-fit=cover`; pad headers, tab bars, docks and sheets with `env(safe-area-inset-*)`.
- Inputs at 16 px or more (no iOS zoom). Never disable zoom.
- No tap highlight; every tappable thing has its own `:active` state (scale .97 for buttons/cards, background for rows).
- `:hover` only inside `@media (hover: hover) and (pointer: fine)`.
- Tap targets 44 px or more.
- Tabular numbers for prices, counts and times.

**Anti-slop**
- One accent per concept, stated at the top of its `<style>`; spent on the primary action, the active tab and progress.
- One grey family per concept.
- One radius scale per concept, stated in a comment (e.g. "pills 999 · cards 22 · inputs 14").
- No emoji in chrome. Icons are one stroked SVG family.
- One label per intent across a concept ("Book", "Get my quote", "Request booking" — pick one per flow and keep it).
- Full state cycles: empty, error and success states are designed, not defaulted.

**Navigation**
- Bottom tab bar, five tabs max, tabs never slide.
- Short interruptions (service details, a person's services) are sheets: drag the grabber down to close, tap the scrim, or press Esc.
- Sending a request is a one-way door: the form is replaced by a confirmation, never left behind it.

**Motion**
- Frequency gate first: tab switches and typing get nothing; presses under 150 ms; sheets and toasts get standard motion; delight only on rare moments (a stamp, a match).
- Anything a finger drags follows 1:1 and keeps its release velocity (`MG.dragToClose`, `MG.swipeDeck`).
- Entrances ease-out under 300 ms (`cubic-bezier(.23, 1, .32, 1)`); sheets use `cubic-bezier(.32, .72, 0, 1)`.
- Respect `prefers-reduced-motion`.

**Honesty**
- Prices come from mobileglow.ca (`concepts/shared/menu.js`). Never invent a price, a stat or a review.
- Placeholders sit in [brackets]. Programs the owner hasn't set (referral amounts, perks, group rates) are labelled "suggested".
- Sample data (open times, nearby sessions) is labelled sample, and never shows a client's address.

## Building a concept

1. `concepts/<id>/app.html` — one file, screens in the hash (`#home`, `#book`…), using `concepts/shared/shell.css` and `concepts/shared/menu.js`, rendered by `runtime/dc-runtime.js`.
2. Add it to `assets/concepts.js` (`app: true`, a `batch`, five pages, features that point at real screens).
3. Capture `assets/thumbs/<id>-a.jpg` and `-b.jpg` at 390 × 844, 1.5×.
4. Run the audit at 320 / 390 and a flow test for the booking path. Zero console errors, zero overflow.
