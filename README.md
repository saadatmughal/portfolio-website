# Saadat Ali — Software Engineer Portfolio

This is a small static portfolio website for Saadat Ali showcasing education, skills, projects, certifications and contact information.

The site is built with simple HTML/CSS/JavaScript and a modern design (custom stylesheet). It uses the Tailwind CDN for utility helpers and a custom `style.css` for the main theme.

## What you'll find here

- Clean, professional hero with profile card and CTAs
- Education timeline and cards
- Skills grid and interactive tags
- Projects, certifications and interests sections (placeholders)
- Contact form with basic client-side validation
- Responsive layout and accessible navigation

## Tech stack

- HTML5
- CSS (custom stylesheet `style.css`) — includes variables, gradients and utility classes
- Tailwind CSS (CDN) used for rapid layout utilities
- Vanilla JavaScript (`script.js`) for mobile navigation, smooth scrolling and simple form validation

## Project structure

```
index.html         # main HTML file (entry point)
style.css          # main stylesheet (theme & component styles)
script.js          # small UI behaviors (menu, form, year)
README.md          # this file
```

## How to preview locally (Windows / PowerShell)

1. Open the project folder in File Explorer and double-click `index.html` — this will open it in your default browser.

OR from PowerShell (while in the project folder):

```powershell
# Open index.html in the default browser
Start-Process .\index.html
```

If you use VS Code, install the "Live Server" extension and click "Go Live" for auto-reloading while you edit.

## Quick notes for customization

- Colors: edit the CSS variables at the top of `style.css` to change the primary, accent and background colors.
- Avatar / logo: replace the placeholder avatar/logo URLs in `index.html` with your own image files (prefer web-optimized images like 200–400px wide JPG/PNG or an optimized SVG).
- Contact form: the current form performs client-side validation only and simulates a submission. To receive messages, wire the form to a server endpoint or use a serverless form service (Formspree, Netlify Forms, etc.).

## Accessibility & performance tips

- I added ARIA attributes to the mobile menu and improved keyboard focus styles. Run an automated accessibility audit (axe or Lighthouse) and address any remaining warnings.
- Optimize images (compress and serve webp where possible) to improve load time.

## Changes / Improvements included in this version

- Reworked hero layout into a two-column design with profile card and CTAs
- Added a professional color palette with an accent color and gradients
- Improved header accessibility and mobile menu ARIA attributes
- Enhanced skill tags, education cards and footer for a polished look
- Removed duplicate/obsolete CSS and fixed syntax issues

## Next steps (recommended)

- Add a Projects showcase section with screenshots, descriptions and live/demo links
- Hook the contact form to a real email endpoint or serverless function
- Replace placeholder images with your own photo and project screenshots
- Run Lighthouse and axe audits and fix any accessibility or performance issues

## Contact

If you want further help customizing this site (adding projects, wiring forms, deploying), tell me what you'd like and I can implement it.

---

License: You can add an open-source license if you want (MIT is common for portfolios). If you'd like, I can add `LICENSE` with MIT text.
