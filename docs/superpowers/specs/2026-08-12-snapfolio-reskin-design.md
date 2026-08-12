# Design: Reskin portfolio site in SnapFolio's visual language

## Goal
Restyle the existing single-page portfolio (`index.html`, `style.css`, `script.js`) to visually match the BootstrapMade "SnapFolio" template (https://bootstrapmade.com/demo/SnapFolio/), while keeping all existing content, copy, and sections. This is a visual/structural rebuild, not a content rewrite.

## Reference design facts (scraped from SnapFolio)
- Dark theme. CSS variables: `--background-color: #1f1f1f`, `--surface-color: #232323`, `--default-color: #ffffff`, `--heading-color: #ffffff`, `--accent-color: #ececec`, `--contrast-color: #310606` (text-on-accent).
- Fonts: Roboto (body/default), Ubuntu (headings), Nunito (nav).
- Fixed left sidebar nav (icon + label links), logo/name at top, social icons at bottom, dark background. Collapses to an off-canvas panel behind a hamburger toggle on mobile.
- Hero: two-column layout. Left: name, rotating/typed role text (e.g. "I'm a `<rotating text>`"), description, CTA buttons, social icons. Right: circular profile photo with a soft accent-colored blob shape behind it.
- Section pattern throughout: small label + big heading, dark surface cards for content boxes (about highlights, skills, resume items, project cards, certifications, interests, contact cards).

## Scope decisions (from user)
1. **Nav**: Fixed left sidebar (not top navbar), same as reference. Must be responsive — collapses/hides behind a toggle on mobile rather than staying docked.
2. **Hero**: Add rotating role-title text (cycles through the user's actual roles, e.g. "Junior SQA Engineer", "Manual Tester", "API Tester") and a circular profile photo with an accent-colored blob background (CSS-only blob, no new image asset).
3. **Sections**: Keep every existing section and its content as-is (Home/Hero, About, Education, Experience, Skills, Projects, Certifications, Interests, Contact) — restyle in place, do not merge/drop sections to match SnapFolio's exact section set.
4. **Testing**: User will test the result themselves in a browser; implementation does not need to include a live browser verification pass.

## Structural changes

### HTML (`index.html`)
- Replace `<header>` top navbar with a fixed left `<aside>`/`<nav>` sidebar: logo+name at top, icon+label nav links for all 7 sections, social icons pinned at the bottom.
- Add a mobile toggle button (hamburger) that's fixed/visible only on small screens, and an off-canvas slide-in behavior for the sidebar on mobile (overlay + close-on-link-click), replacing the current `#mobile-menu` dropdown.
- Hero section: keep two-column structure but rework right column to a circular profile image wrapped in a blob-shaped colored background (pure CSS shape, e.g. `border-radius` blob or `clip-path`), and change the subtitle to hold a `<span>` target for the rotating-text script.
- All other sections (About, Education, Experience, Skills, Projects, Certifications, Interests, Contact, Footer) keep their existing markup/content, only class names/structure adjusted as needed to hook into new card/box styling.

### CSS (`style.css`)
- Replace the existing color variable block (indigo/pink/light-theme values) with the SnapFolio-derived dark variables listed above, plus one added accent color for gradient-text/hover highlights (since SnapFolio's own accent is a neutral off-white and the current site's hero relies on a gradient-text treatment worth preserving).
- Swap Google Fonts import from Inter to Roboto + Ubuntu + Nunito; update `--font-stack`-equivalent usages.
- New sidebar nav styles: fixed position, full-height, dark background, icon+label link rows, active/hover states, bottom-aligned social icons; off-canvas transform + overlay backdrop for mobile.
- Adjust `.main-content`/section container left padding/margin to clear the sidebar width on desktop; full-width with top padding for the mobile hamburger toggle on small screens.
- New hero styles: circular image frame, CSS blob background shape, rotating-text span styling (cursor blink optional).
- Re-skin existing card-style components (highlight-card, timeline, experience-card, skill-category, project-card, cert-card, interest-card, contact-info-card) to use `--surface-color` backgrounds, subtle borders, and the new heading/accent colors — no structural rewrite of these components beyond color/spacing/typography.
- Footer restyled to dark surface, same content/links.

### JS (`script.js`)
- Add a small dependency-free rotating/typed-text effect for the hero role subtitle, cycling through an array of the user's actual roles.
- Replace existing hamburger/mobile-menu toggle logic with sidebar-specific open/close logic (toggle a class on the sidebar + body scroll lock + close on link click or outside-click).
- Keep existing scroll-to-top button and active-nav-link-on-scroll logic, retargeted to the new sidebar link markup (same `href="#section"` pattern, so scroll-spy logic should need minimal changes).

## Out of scope
- No new images/assets beyond what already exists (`profileSA.svg`); the hero photo will reuse the existing profile image.
- No changes to actual content/copy in any section.
- No live browser testing pass by the assistant — user will verify.

## Testing
User will manually verify in-browser (desktop + mobile sidebar collapse, rotating hero text, all sections render correctly) after implementation.
