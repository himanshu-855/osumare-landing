# Osumare real estate landing page

**Live Demo:** https://osumare-landing-kappa.vercel.app/

Open [dist/index.html](dist/index.html) in a browser to preview the finished page. The build includes the React bundle, styles, and optimized artwork. It runs directly from disk.

## Rebuild from source

With Node.js and npm installed, run these commands from this folder.

```sh
npm install
npm run build
```

Open `dist/index.html` again after a rebuild. The React components and content are in `src/`. The HTML template and WebP artwork are in `public/`.

## Design and interactions

The desktop layout follows the supplied Figma design export. The grids and split sections reflow for tablets and phones. Artwork below the hero loads lazily.

- The testimonial uses the quote and portrait supplied in the design export. The portrait button opens the quote in a keyboard-accessible dialog. The arrows are disabled because the export contains one testimonial.
- The FAQ preserves the three repeated campaign-measurement rows in the design, with the last row open by default.
- The contact form validates required fields and prepares an email draft. Selecting the draft link opens the user's email app, where they can review and send it.
- Montserrat and Open Sans are bundled under the SIL Open Font License and load from disk.

## Verification

The local build passed layout and interaction checks in Chrome, Edge, Firefox, and Playwright WebKit at 320, 390, 768, 1100, and 1440 pixels wide. Chrome also passed the automated axe checks for WCAG 2.1 A and AA rules.
