# Jhon Guiller Barenio | Portfolio

React, TypeScript, Vite and Three.js. Use Node.js 24.

    npm ci
    npm run dev
    npm run build
    npm run preview

Serve dist at the domain root. Vercel builds the site from source. Keep the existing audio files in public when rebuilding. The player also accepts local audio. The contact form opens an email draft by default. For server delivery configure VITE_DIRECT_CONTACT=true at build time and set RESEND_API_KEY and CONTACT_FROM on the server. Never expose the secret through a VITE variable.

## Editing

- src/content.ts holds the projects, music and profile links. Add a resume path and certificate paths only when files are available.
- src/studies.ts holds the project context and implementation details. Keep titles in sync with content.ts.
- src/site.css controls the layout, type and theme. src/arcade.css is scoped to the game.
- src/sculpture.ts draws the knot after pointer movement. The static rendering in public/knot.webp is also used with reduced motion and when WebGL is unavailable.
- The BizFlow screenshots are from an isolated demo shop. Only the public app is linked.

## Testing

    node tests/contact.mjs
    node tests/race.mjs
    npm run build

Try Ctrl or Command + K, search, gallery filters, grid/list, saving, browser history, image enlargement, light theme, music, arcade, form validation and narrow layouts. Use ?project=bizflow#work for a direct case study.
