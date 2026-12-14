# Blind Spots: Aral Sea study

A prototype for a citizen science platform that shows what satellite images of a place leave out, and lets people answer back.

Live prototype: https://aral-observatory.giorgio-c17.workers.dev

## What it does

- Shows the Aral Sea from 2000 to 2026 in two open archives: NASA MODIS Terra (GIBS) and Sentinel-2 cloudless (EOX).
- For each sensor, states its scale, resolution and assumptions. Years without an image stay visible as gaps.
- Draws the shoreline of the late 1950s (Natural Earth).
- Holds notes pinned to the map. Every note is labelled as data, interpretation, situated knowledge or speculation, and carries a ring that shows how sure its author is of the place.
- Visitors can add their own notes. In this prototype they stay in the visitor's browser (localStorage) and can be copied or downloaded to send in.

## How it is built

A static site with no build step and no server code.

- `index.html`: markup and styles
- `assets/app.js`: the application, including the notes and the 1950s shoreline
- `assets/leaflet.js`, `assets/leaflet.css`: Leaflet 1.9.4
- `assets/fonts/`: Lexend, self-hosted
- `NOTE-FORMAT.md`: the note format, version 0.1
- `_headers`: security headers for Cloudflare (strict content security policy, no third-party scripts, no trackers)

To run it locally, serve the folder from its root, for example `python3 -m http.server`, and open http://localhost:8000.

## Next steps

A shared database to replace browser storage, interfaces in Kazakh and Russian, review and governance rules written with contributors, and version 1 of the note format (see `NOTE-FORMAT.md`).

## Licenses

- Code: MIT, see `LICENSE`.
- Notes: each note belongs to its author and is not covered by the code license.
- Photographs: not included, all rights reserved.
- Leaflet: BSD 2-Clause, see `assets/LEAFLET-LICENSE.txt`.
- Lexend: SIL Open Font License 1.1, see `assets/fonts/Lexend-OFL.txt`.
- Imagery is loaded from its providers under their own terms: NASA GIBS (open data); Sentinel-2 cloudless by EOX IT Services GmbH, contains modified Copernicus Sentinel data, 2016 under CC BY 4.0 and later years under CC BY-NC-SA 4.0. Shoreline: Natural Earth, public domain.

Giorgio Vitale, Berlin, 2026.
