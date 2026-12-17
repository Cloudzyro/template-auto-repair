# Unslop pass

Done with the unslop skill (unslop by Damir Sokolovsky, @heydamir, CC BY 4.0) on November 25, 2026.

## Audit

Light slop: built against the direction from the start, so this was polish mode. Signs found:

- The accent spread over the chrome: every job code in every price table, every row's Book link, the home price list and the team roles were safety orange, so nothing stood out (`.code` in `global.css`, `ServiceGroup.astro`, `about.astro`)
- A job-style code ("ERR-404") on the not found page, diluting the signature (`404.astro`)

No gradients, glows, gradient text, emoji, pill badges, uppercase tracked labels, 700+ weights, italic emphasis, trailing periods on labels, hype words, looping motion or `transition-all` were found.

## Direction

- Product: an independent garage in Kirkstall, Leeds, for drivers who want to know the price before the work and book the car in
- Character: straight-talking, methodical, open about money
- World: workshop manuals, carbon-copy job cards, tool steel, the parts counter; cool grey manual-paper neutrals, near-black ink and safety orange as the one accent
- Moments: the sample work order in the hero (vehicle, mileage, coded line items, total, approval and the technician's signature) and the services price tables
- Signature: mono job codes (BR-02, DX-01), used only for services, in the tables, the booking form, the work order and on reviews

## Changes

- Spacing: no change needed (4px scale, one row height per table, cards 24 padding)
- Colour: job codes and Book links moved to secondary ink, with orange only on hover; team roles muted; orange now marks the primary buttons and the work order's line codes
- Copy: no change needed (headline says what the garage does: prices in writing before work starts)
- Type: no change needed (Chivo at 400 and 500, Chivo Mono for codes, prices, hours and mileage, tabular figures)
- Layout: no change needed (split hero with the work order, price tables beside each group's note, wider first review)
- Details: "ERR-404" removed from the not found page so codes only ever mean a service
- Motion: no change needed (colour transitions and a small press scale only)

screenshot-2: Services and prices, brakes and oil tables with codes, times and price ranges
screenshot-3: Book a service form with front pads and rotors ticked from a Book link

## UK edition (17 December 2026)

Rewritten for a British garage: Ackroyd Motors, Kirkstall, Leeds. UK English, pounds with VAT included, servicing and MOT, tyres, pads and discs, a job card with a registration in place of a VIN, a 12-month guarantee, UK times (7.30am) and the Europe/London time zone.
