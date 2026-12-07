# Mohammed Junaid & Nafiya Benzy — Wedding Invitation

A static, mobile-first digital wedding invitation. Guests tap a ribbon-tied painted envelope, it opens, and the invitation unfolds.

**Saturday, 26 December 2026 · 11:00 AM onwards · Fujairah Palace, Tirur Road, Kuttippuram**

## What's inside
- Envelope opening animation (bow unties, flap lifts, letter rises)
- Hero card with Bismillah, the couple's names, date and venue
- Live countdown to 26 Dec 2026, 11:00 AM IST
- Our Story with Qur'an 30:21
- The Celebration card with a Google Maps link
- The Day programme timeline
- Hosts and family details, plus an "Add to calendar" (.ics) button
- English / Malayalam toggle, and background music that starts when the envelope is opened

## Editing
- **Text (English & Malayalam):** the `I18N` object in `script.js`
- **Date/time, map link, programme:** the `CONFIG` object at the top of `script.js`
- **Music:** replace `assets/audio/music.mp3` with any MP3 (keep the same name)

All artwork in `assets/img` is original, painted procedurally for this invitation. The fonts are self-hosted under the SIL Open Font License, and the music is a solo-piano arrangement of Pachelbel's Canon in D (public domain), rendered with the Salamander Grand Piano samples by Alexander Holm (CC BY 3.0, https://creativecommons.org/licenses/by/3.0/).

## Hosting
Served by GitHub Pages from the `main` branch root. No build step is needed.
