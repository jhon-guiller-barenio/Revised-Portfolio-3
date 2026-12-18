# Jhon Guiller Barenio · Sunset portfolio

## Run on Windows, macOS or Linux

Extract the ZIP. Open a terminal in the folder containing package.json.
Use Node.js 22.12+ or Node.js 24 and npm. This project was built with Node.js 24.

    npm ci
    npm run dev

Open the local address Vite prints. Stop with Ctrl+C. To check the production build run

    npm run build
    npm run preview

The supplied dist folder is already built. You can also serve it without installing npm packages by running the following in the project folder with Python 3 installed.

    python -m http.server 8000 --directory dist

Open http://localhost:8000. Use a local server because the browser loads JavaScript modules and audio over HTTP. No command above publishes the site.

## Edit your content

- src/content.ts contains project details, URLs, music, contact address and external profiles. GitHub is the supplied social profile. Add additional label and href entries to social when available.
- The opening uses a layered mountain sunset. Both public/coast.webp and public/portrait.webp appear in About Me. Select either to see the original. Both files retain the supplied originals. Tongits Club, BlueLedger, Invoker Lab and Arduino Smart Fan use illustrated covers. The chart on the BlueLedger cover is illustrative.
- The three certificate names are listed. Add authentic images or PDFs in public and set each file value in src/content.ts to a URL like /support.pdf. This enables full-screen viewing. Add a résumé the same way and set resume to '/resume.pdf'. Only use documents intended for public access.
- Keep the existing projects/invoker-lab folder from your original repository if you replace the site at the same domain. The portfolio links to that game on the existing Vercel site. The game's own files were not supplied. If hosted elsewhere, change its URL in src/content.ts.
- Set og:url and og:image in index.html to match your final public domain if it changes. Rebuild after editing.
- src/style.css defines the base layout. src/studio.css styles the gallery and player. src/sunset.css defines the new visual theme. src/Horizon.tsx draws the stars and controls parallax, which respects reduced motion. The landscape is included in public/ridges.webp. To regenerate it optionally, run node tools/landscape.mjs with ImageMagick convert installed.
- The theme button cycles sunset, monochrome, midnight and light. Music starts only after an explicit action. The tracks are bundled original instrumentals. Theme and volume use local storage. The waveform uses Web Audio when available. The file picker adds tracks for this session only. Audio stays on the device. Use the top grip to reposition the player on desktop.
- src/main.tsx contains the header, hero and first-visit animation. Edit src/Gallery.tsx for About, project details, skills and certificates. src/Player.tsx handles music. src/Contact.tsx handles the form.
- Run node tests/contact.mjs to check server validation with a simulated email provider. No mail is sent.

## Contact

By default the form validates input and opens a draft in the visitor's email app. The visitor sends the email. The address and copy button work independently.

For optional direct delivery through the Vercel function in api/contact.js, configure these environment variables in the Vercel project before rebuilding.

| Variable | Value |
| --- | --- |
| VITE_DIRECT_CONTACT | true |
| RESEND_API_KEY | Server-side Resend API key |
| CONTACT_FROM | Sender address on a domain verified in Resend |

Keep the key server-side and out of source control. Change the recipient in api/contact.js if you change the contact address. Use the Vercel development environment for function testing. Vite preview alone serves the static frontend. The default build uses email drafts. If direct submission fails the form offers a draft link. Test delivery with your own account before relying on it and configure spam controls for public use.

## GitHub and Vercel

Use the extracted project files at the repository root, including the lockfile, public, src, api and vercel.json. Avoid committing node_modules. If you are updating the original portfolio, retain the separately hosted game files described above. When you choose to deploy, import the repository into Vercel with the Vite preset, npm run build and output directory dist. The included vercel.json sets those build options. The dist folder alone can be served as a static site with the default mail draft behavior.

## Dependencies

React, Vite, TypeScript, Tailwind CSS, Three.js, GSAP ScrollTrigger, Framer Motion, Lenis, Lucide, Simple Icons and locally bundled Space Grotesk. See THIRD-PARTY.txt for package notices. Brand icons identify their respective technologies.

## Solar Drift and project tools

Choose Play game at the bottom of the opening screen. Collect 12 cyan crystals before hitting three rocks. Use A and D, arrow keys, the on-screen buttons, or tap or swipe on the track. P toggles pause. Escape closes the game. Your best score and project favorites stay in local storage in this browser.

Edit src/Arcade.tsx for rendering and controls, src/race.ts for the simulation and src/arcade.css for layout. Run node tests/race.mjs on Node 24 to check scoring and collisions.

Under Selected work, search by title, category or feature. Select the heart to save a project. Saved shows your favorites. Copy link in a project opens that detail directly for anyone who can reach the site. Local preview links only work locally. The URL uses the title in lowercase with hyphens, for example /?project=tongits-club#work.
