# JGB portfolio design and test notes

The work is isolated on `portfolio/retro-desk`. The previous review had a strong project gallery and a playable game. The largest gaps were limited arcade settings, a player with little visual feedback while paused, and project pages that left the audience and design decisions implicit.

## Design references

The first three guided the direction. These are independent design decisions based on publicly accessible reference descriptions and listings. No third-party artwork or layouts were imported. Godly was unavailable. The reference review did not include a device-by-device test of the external sites.

1. [Jonatan Robin · A Pretty Cool Interactive Desk](https://dribbble.com/shots/27775031-New-portfolio-A-Pretty-Cool-Interactive-Desk) — An illustrated workspace invites exploration. The computer starts the game and has a power switch. A separate button makes the game discoverable on touchscreens.

2. [Subhadeep Chell · Minimal, Timeless Portfolio](https://dribbble.com/shots/26147693-Minimal-Timeless-Portfolio-UI-for-Developers-Designers) — A restrained type scale and legible project links keep the work easy to scan. Project names and save controls sit above the images.

3. [Natasha Tenggoro · Curated](https://curated.design/sites/s/3095/) — A compact role line and direct contact links leave space for colorful project previews. The desktop hero uses a balanced split.

4. [Dias · Personal Portfolio](https://dribbble.com/shots/26898790-Personal-Portfolio-Website-Design) — Window framing helps group each project. The title strip and category icon stay outside the artwork.

5. [Sajjadul Kibria · Vintage OS Portfolio](https://dribbble.com/shots/27775181-Vintage-OS-Portfolio-Template) — Desktop metaphors can make browsing playful. Use a command palette and a single optional draggable player to avoid overlapping windows.

6. [Charlene Peruchi · Pixel art desktop](https://dribbble.com/shots/21766990-Landing-Page-in-Pixel-Art-Desktop) — Pixel art can carry personality in a very small area. The monitor expression and game skyline keep this detail out of body text.

7. [Richard Ekwonye · Curated](https://curated.design/sites/s/3169/) — Contrast and spatial separation make the name easy to find. The surname underline adds emphasis without increasing the heading size.

8. [Harry Atkins · Curated](https://curated.design/sites/s/2998/) — Keep motion local to interactions. The logo, plant and computer respond to the pointer, with a reduced-motion option.

9. [InversWeb · Personal Portfolio](https://dribbble.com/shots/27358003-Personal-Portfolio-Website-Design) — Keep a short path from the introduction to the contact form. The form offers a clearly labeled draft when direct email is unavailable.

10. [Bruno Arizio · Awwwards presentation](https://assets.awwwards.com/awards/gallery/2020/09/live-presentation-jonas-bruno.pdf#page=7) — Balance a left-aligned introduction with one image on the right. Keep the hero short enough for the project section to appear quickly.

11. [ThemeGoods · Grand Portfolio on Landingfolio](https://www.landingfolio.com/templates/post/grand-portfolio) — Use different presentation formats for different visitors. An image grid and compact list share a single filter state.

## Structure and reproduction

Run `npm ci`, `npm run build` and `npm run preview` with Node 24. The Vercel configuration rebuilds from source. The static output in `dist` is for an HTTP server. The contact API requires the serverless runtime.

| Path | Purpose |
| --- | --- |
| src/main.tsx, src/Desktop.tsx | Responsive shell, command palette, progress line and hand-drawn desk |
| src/Gallery.tsx, src/content.ts, src/studies.ts, src/notes.ts | Gallery, case studies, contribution summaries, design notes and related work |
| src/Arcade.tsx, src/Game.tsx, src/race.ts | Monitor power, lazy-loaded game, sound cues and race simulation |
| src/Player.tsx | Local audio, playback preferences, playlist and waveform |
| src/Contact.tsx, api/contact.js | Validated draft fallback and optional server-side email |
| src/site.css, src/arcade.css, src/edition.css | Theme tokens, layout, interaction and responsive styling |
| public | Original previews, compact AVIF derivatives and portfolio sharing card |

## Review and testing

First pass. Rebalanced the introduction and desk, moved the game to an on-demand chunk, checked ten viewport widths and reviewed the game overlay. An empty idle visualizer and unnecessarily large mobile artwork stood out.

Second pass. Added a resting waveform, track-specific record labels and smaller image sources for mobile. The dashboard thumbnail shrank from 71,952 to 15,174 bytes. Case studies keep the larger source. Fixed Escape in the populated search palette and verified the behavior again.

- TypeScript and the Vite production build passed. The race simulation tests passed at 30, 60 and 120 updates per second. The contact handler passed its mock provider tests.
- Chromium checked horizontal overflow at 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 CSS pixels. All ten widths fit. This is browser emulation, not physical device certification.
- Browser checks covered mobile navigation, project search, favorites, persistent list view, the Games filter, all ten case studies, arrow keys, the three BizFlow screens, image zoom, theme selection and command search.
- Validated project link destinations as HTTPS strings. Remote app availability was not tested. No customer or private production information was requested.
- Tested the power switch, Turbo mode, sound control, start, lane change, pause, resume and fullscreen. A silent local WAV exercised the player, shuffle, repeat, minimize, playback and persistence. No new songs were added. Existing track metadata does not identify artists. Local files with an artist and title separated by a spaced hyphen display both.
- Contact validation rejected a malformed address and a short message. No mail was sent. Server delivery depends on the existing Vercel settings. With direct delivery disabled, the form opens a draft.
- The contribution and design summaries are editorial interpretations of existing project descriptions. Confirm personal roles and technical claims before publishing. Resume and certificate files were unavailable, so the interface avoids empty download links.

## Local mobile Lighthouse 13.9.1

| Chromium run | Performance | Accessibility | Best practices | SEO | LCP | Total blocking time | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Earlier review, SwiftShader | 66 | 100 | 100 | 100 | 0.9 s | 5,810 ms | 0.001 |
| Updated review, SwiftShader | 69 | 100 | 100 | 100 | 0.9 s | 4,460 ms | 0.001 |
| Updated review, GPU disabled | 100 | 100 | 100 | 100 | 0.9 s | 50 ms | 0.001 |

These are individual local laboratory measurements with the same mobile Lighthouse preset. The rendering configuration materially affected blocking time. The performance goal of 95 was not consistently met. The numbers do not establish production Core Web Vitals or full accessibility compliance.

