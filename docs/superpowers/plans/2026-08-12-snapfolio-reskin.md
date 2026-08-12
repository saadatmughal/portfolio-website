# SnapFolio Reskin Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the existing portfolio (`index.html`, `style.css`, `script.js`) into SnapFolio's dark, fixed-sidebar visual language, keeping every existing content section and its copy intact.

**Architecture:** No build tooling — this is plain HTML/CSS/JS edited in place. Work proceeds foundation-first (color/font variables) → structural (sidebar nav) → hero → content-section reskins → contact/footer, so each later task can rely on variables/classes the earlier tasks already introduced.

**Tech Stack:** Static HTML5, CSS3 (custom properties, flexbox/grid), vanilla JS (no frameworks/libraries — matches the current site, and keeps the rotating hero text dependency-free per spec).

## Global Constraints
- Keep all existing section content/copy unchanged (spec: "Sections" decision — keep all, restyle in place).
- Dark palette exactly as scraped from SnapFolio: `--background-color: #1f1f1f`, `--surface-color: #232323`, `--default-color: #ffffff`, `--heading-color: #ffffff`, `--accent-color: #ececec`, `--contrast-color: #310606` (text placed on accent-colored elements).
- Fonts: Roboto (body), Ubuntu (headings), Nunito (nav) — via Google Fonts, replacing the current Inter import.
- Sidebar nav is fixed-left on desktop, collapses to an off-canvas panel behind a hamburger toggle on mobile (spec: "Nav layout" decision).
- Hero keeps two columns; right column becomes a circular photo with a CSS-only accent-colored blob behind it; role subtitle becomes rotating/typed text cycling through the user's actual roles (spec: "Hero style" decision).
- No new image assets — reuse `profileSA.svg` for the hero photo.
- No live browser testing by the implementer — user verifies visually themselves (spec: "Testing"). Each task instead ends with a mechanical, grep/brace-check style verification.

---

### Task 1: Foundation — color variables and fonts

**Files:**
- Modify: `style.css:1-53` (`:root` variable block and any `--font-stack` usages)
- Modify: `index.html:11-15` (Google Fonts `<link>` tags)

**Interfaces:**
- Produces: CSS variables consumed by every later task — `--background-color`, `--default-color`, `--heading-color`, `--accent-color`, `--surface-color`, `--contrast-color`, `--accent-highlight` (new, see below), and font stacks `--font-body`, `--font-heading`, `--font-nav`.

- [ ] **Step 1: Replace the Google Fonts `<link>` tags**

In `index.html`, replace:
```html
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet" />
```
with:
```html
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&family=Ubuntu:wght@400;500;700&family=Nunito:wght@400;600;700&display=swap"
        rel="stylesheet" />
```

- [ ] **Step 2: Replace the `:root` color/font variable block**

In `style.css`, replace the existing `:root { ... }` block (lines ~11-53, covering `--primary` through `--font-stack`) with:
```css
:root {
  /* SnapFolio dark palette */
  --background-color: #1f1f1f;
  --default-color: #ffffff;
  --heading-color: #ffffff;
  --accent-color: #ececec;
  --surface-color: #232323;
  --contrast-color: #310606;

  /* Single vivid accent for gradient-text/highlights, since SnapFolio's own accent is neutral */
  --accent-highlight: #22d3ee;
  --accent-highlight-light: #67e8f9;

  --border-color: rgba(255, 255, 255, 0.08);
  --text-muted: rgba(255, 255, 255, 0.6);

  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.3);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.4);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.5);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.5);

  --font-body: "Roboto", system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
  --font-heading: "Ubuntu", sans-serif;
  --font-nav: "Nunito", sans-serif;
}
```

- [ ] **Step 3: Update `body` to use the new variables**

In `style.css`, find the `body { ... }` rule (around line 68) and ensure it reads:
```css
body {
  font-family: var(--font-body);
  color: var(--default-color);
  background-color: var(--background-color);
}
```
(Keep any other existing declarations already inside `body {}` that aren't color/font related — just update the `font-family`/`color`/`background-color` lines.)

- [ ] **Step 4: Verify no leftover references to removed variables**

Run: `grep -n "var(--primary)\|var(--secondary)\|var(--bg-primary)\|var(--text-primary)\|var(--bg-gradient" style.css`
Expected: matches print (these are used throughout the file and will be fixed in later tasks as each section is touched) — confirm the command runs without error; this is a baseline count, not a pass/fail gate yet.

Run: `grep -c "font-stack" style.css`
Expected: `0` (old variable name fully removed from the `:root` block)

- [ ] **Step 5: Commit**

```bash
git add index.html style.css
git commit -m "Switch color palette and fonts to SnapFolio dark theme"
```

---

### Task 2: Sidebar navigation — markup and desktop styles

**Files:**
- Modify: `index.html:24-80` (replace `<header>` block)
- Modify: `style.css:95-...` and `869-990` (`.header`, `.nav-container`, `.logo-link`, `.nav-menu`, `.desktop-menu`, `.nav-link`, `.hamburger`, `.mobile-menu`, `.mobile-menu-list` rules — replaced with sidebar equivalents)

**Interfaces:**
- Consumes: `--background-color`, `--surface-color`, `--accent-color`, `--font-nav` from Task 1.
- Produces: `.sidebar` (fixed nav container), `.sidebar-nav-link` (each link), `.sidebar-toggle` (mobile hamburger button, id `sidebar-toggle`), `.sidebar.open` (mobile-open state class) — consumed by Task 3 (mobile behavior + JS) and Task 4 (main-content offset).

- [ ] **Step 1: Replace the `<header>` block in `index.html`**

Replace the entire block from `<header class="header" aria-label="Main navigation">` through its closing `</header>` (originally lines 26-80) with:
```html
    <aside class="sidebar" aria-label="Main navigation">
        <div class="sidebar-inner">
            <a href="#home" class="sidebar-logo" aria-label="Home">
                <img src="profileSA.svg" alt="logo" class="sidebar-logo-img" />
                <span class="sidebar-logo-text">Saadat Ali</span>
            </a>

            <nav class="sidebar-nav" role="navigation">
                <ul class="sidebar-nav-list" role="menubar">
                    <li role="none"><a role="menuitem" href="#home" class="sidebar-nav-link"><span class="sidebar-nav-icon">🏠</span>Home</a></li>
                    <li role="none"><a role="menuitem" href="#about" class="sidebar-nav-link"><span class="sidebar-nav-icon">👤</span>About</a></li>
                    <li role="none"><a role="menuitem" href="#education" class="sidebar-nav-link"><span class="sidebar-nav-icon">🎓</span>Education</a></li>
                    <li role="none"><a role="menuitem" href="#skills" class="sidebar-nav-link"><span class="sidebar-nav-icon">🛠️</span>Skills</a></li>
                    <li role="none"><a role="menuitem" href="#projects" class="sidebar-nav-link"><span class="sidebar-nav-icon">📁</span>Projects</a></li>
                    <li role="none"><a role="menuitem" href="#certifications" class="sidebar-nav-link"><span class="sidebar-nav-icon">🏆</span>Certifications</a></li>
                    <li role="none"><a role="menuitem" href="#contact" class="sidebar-nav-link"><span class="sidebar-nav-icon">✉️</span>Contact</a></li>
                </ul>
            </nav>

            <div class="sidebar-socials">
                <a href="https://github.com/saadatmughal" target="_blank" aria-label="GitHub" class="sidebar-social-link">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.75 5.48.75 11.74c0 4.96 3.22 9.17 7.69 10.65.56.1.77-.24.77-.54 0-.27-.01-1-.01-1.95-3.13.68-3.8-1.52-3.8-1.52-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.16 1.71 1.16 1 .71 2.62.51 3.26.39.1-.3.39-.51.71-.63-2.5-.28-5.12-1.25-5.12-5.58 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.42.11-2.96 0 0 .95-.31 3.12 1.16.9-.25 1.86-.38 2.82-.38.96 0 1.92.13 2.82.38 2.17-1.47 3.12-1.16 3.12-1.16.61 1.54.23 2.68.11 2.96.72.79 1.16 1.8 1.16 3.02 0 4.34-2.63 5.3-5.12 5.58.4.35.75 1.03.75 2.08 0 1.5-.01 2.71-.01 3.08 0 .31.21.65.78.54 4.47-1.48 7.69-5.69 7.69-10.65C23.25 5.48 18.27.5 12 .5z" /></svg>
                </a>
                <a href="https://linkedin.com/in/saadat-ali-493388370" target="_blank" aria-label="LinkedIn" class="sidebar-social-link">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.25 8.25h4.5V24h-4.5V8.25zM9.75 8.25h4.32v2.14h.06c.6-1.13 2.06-2.32 4.24-2.32 4.54 0 5.38 2.99 5.38 6.88V24h-4.5v-7.5c0-1.79-.03-4.09-2.49-4.09-2.49 0-2.87 1.94-2.87 3.97V24h-4.5V8.25z" /></svg>
                </a>
                <a href="mailto:saadatali7232@gmail.com" target="_blank" aria-label="Email" class="sidebar-social-link">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                </a>
            </div>
        </div>
    </aside>

    <button id="sidebar-toggle" class="sidebar-toggle" aria-expanded="false" aria-controls="main-sidebar" aria-label="Toggle navigation menu">
        <span class="sidebar-toggle-line"></span>
        <span class="sidebar-toggle-line"></span>
        <span class="sidebar-toggle-line"></span>
    </button>

    <div id="sidebar-backdrop" class="sidebar-backdrop"></div>
```

- [ ] **Step 2: Replace the old header/nav CSS with sidebar CSS**

In `style.css`, delete the rule blocks for `.header`, `.header.scrolled`, `.nav-container`, `.logo-link`, `.logo-link:hover`, `.logo-img`, `.logo-text`, `.nav-menu`, `.desktop-menu`, `.nav-link`, `.nav-link::after`, `.nav-link:hover`/`:focus` (and their `::after`), `.hamburger`, `.hamburger-line`, `.hamburger:hover .hamburger-line`, `.mobile-menu`, `.mobile-menu.active`, `.mobile-menu-list` (spanning roughly lines 95-100 and 865-996 — confirm exact boundaries by searching for the selectors above before deleting).

Insert this replacement block in the same location:
```css
/* ===== Sidebar Navigation ===== */
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 260px;
  height: 100vh;
  background-color: var(--surface-color);
  border-right: 1px solid var(--border-color);
  z-index: 100;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease;
}

.sidebar-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 2rem 1.5rem;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  margin-bottom: 2.5rem;
}

.sidebar-logo-img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.sidebar-logo-text {
  font-family: var(--font-heading);
  font-weight: 700;
  color: var(--heading-color);
  font-size: 1.125rem;
}

.sidebar-nav {
  flex: 1;
}

.sidebar-nav-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0;
  margin: 0;
}

.sidebar-nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  color: var(--text-muted);
  font-family: var(--font-nav);
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.sidebar-nav-icon {
  font-size: 1.1rem;
  line-height: 1;
}

.sidebar-nav-link:hover,
.sidebar-nav-link:focus {
  color: var(--default-color);
  background-color: color-mix(in srgb, var(--accent-highlight), transparent 90%);
}

.sidebar-nav-link.active {
  color: var(--default-color);
  background-color: color-mix(in srgb, var(--accent-highlight), transparent 85%);
}

.sidebar-socials {
  display: flex;
  gap: 0.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}

.sidebar-social-link {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: var(--background-color);
  color: var(--text-muted);
}

.sidebar-social-link svg {
  width: 18px;
  height: 18px;
}

.sidebar-social-link:hover {
  color: var(--accent-highlight);
}

/* Mobile toggle button — hidden on desktop */
.sidebar-toggle {
  display: none;
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 101;
  width: 44px;
  height: 44px;
  border-radius: 0.5rem;
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
}

.sidebar-toggle-line {
  width: 22px;
  height: 2px;
  background-color: var(--default-color);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.sidebar-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 99;
}
```

- [ ] **Step 3: Verify old header selectors are gone and new ones are present**

Run: `grep -c "^\.header \|^\.nav-container\|^\.hamburger\|^\.mobile-menu" style.css`
Expected: `0`

Run: `grep -c "^\.sidebar \|^\.sidebar-nav-link\|^\.sidebar-toggle " style.css`
Expected: `3` or more (all three selector groups present)

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "Replace top navbar with SnapFolio-style fixed sidebar"
```

---

### Task 3: Sidebar responsive/mobile behavior (CSS + JS)

**Files:**
- Modify: `style.css` (add a `@media (max-width: 991px)` block near the sidebar rules from Task 2)
- Modify: `script.js:22-84` (replace `initMobileMenu` body)

**Interfaces:**
- Consumes: `.sidebar`, `.sidebar-toggle` (`#sidebar-toggle`), `.sidebar-backdrop` (`#sidebar-backdrop`), `.sidebar-nav-link` from Task 2.
- Produces: `.sidebar.open` toggling behavior and `body.sidebar-locked` (scroll lock) — no other task depends on these names, but keep them exact since they're referenced in both CSS and JS.

- [ ] **Step 1: Add the mobile media-query block in `style.css`**

Add directly after the sidebar rules from Task 2:
```css
@media (max-width: 991px) {
  .sidebar {
    transform: translateX(-100%);
    box-shadow: var(--shadow-xl);
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .sidebar-toggle {
    display: flex;
  }

  .sidebar-backdrop.open {
    display: block;
  }

  body.sidebar-locked {
    overflow: hidden;
  }
}
```

- [ ] **Step 2: Replace `initMobileMenu` in `script.js`**

Replace the full `function initMobileMenu() { ... }` body (lines 25-84) with:
```javascript
function initMobileMenu() {
  const toggle = document.getElementById('sidebar-toggle');
  const sidebar = document.querySelector('.sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const links = document.querySelectorAll('.sidebar-nav-link');

  if (!toggle || !sidebar || !backdrop) return;

  function openSidebar() {
    sidebar.classList.add('open');
    backdrop.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('sidebar-locked');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('sidebar-locked');
  }

  toggle.addEventListener('click', function() {
    const isOpen = sidebar.classList.contains('open');
    isOpen ? closeSidebar() : openSidebar();
  });

  backdrop.addEventListener('click', closeSidebar);

  links.forEach(function(link) {
    link.addEventListener('click', closeSidebar);
  });
}
```

- [ ] **Step 3: Verify JS references match the new markup exactly**

Run: `grep -n "sidebar-toggle\|sidebar-backdrop\|sidebar-nav-link" script.js`
Expected: three `getElementById`/`querySelectorAll` calls, ids/classes matching `index.html` from Task 2 exactly (`sidebar-toggle`, `sidebar-backdrop`, `sidebar-nav-link`).

Run: `node -c script.js`
Expected: no output (syntax valid). If `node` isn't available, instead run `node --check script.js` is equivalent; if Node isn't installed at all, skip this check and note it was skipped.

- [ ] **Step 4: Commit**

```bash
git add style.css script.js
git commit -m "Add responsive off-canvas behavior for sidebar nav"
```

---

### Task 4: Main content offset + hero section rebuild

**Files:**
- Modify: `style.css:1011-1320ish` (`.main-content`, `.hero-section`, `.hero-container`, `.hero-image-wrapper`, `.profile-card`, `.profile-image-container`, `.profile-image`, `.profile-ring`)
- Modify: `index.html:82-197` (`<main class="main-content">` opening tag and the hero `<section>`)

**Interfaces:**
- Consumes: `.sidebar` width (260px, from Task 2) to compute content offset; `--surface-color`, `--accent-highlight` from Task 1.
- Produces: `.hero-role` (span that Task 5's JS types into), `.hero-photo-blob` / `.hero-photo-circle` (photo frame) — no later task depends on these besides Task 5.

- [ ] **Step 1: Offset `.main-content` for the sidebar**

In `style.css`, find the `.main-content` rule (around line 1011) and add/update so it reads:
```css
.main-content {
  margin-left: 260px;
}

@media (max-width: 991px) {
  .main-content {
    margin-left: 0;
    padding-top: 4rem;
  }
}
```
(Keep any other existing declarations in `.main-content` that aren't about margin/positioning.)

- [ ] **Step 2: Update the hero subtitle markup for rotating text**

In `index.html`, replace:
```html
                    <h2 class="hero-subtitle">
                        Junior SQA Engineer
                    </h2>
```
with:
```html
                    <h2 class="hero-subtitle">
                        I'm a <span class="hero-role" id="hero-role">Junior SQA Engineer</span>
                    </h2>
```

- [ ] **Step 3: Rework the profile image wrapper for the circular blob**

In `index.html`, replace the `<div class="profile-image-container">...</div>` block (inside `.profile-card`) from:
```html
                        <div class="profile-image-container">
                            <img src="profileSA.svg" alt="Saadat Ali" class="profile-image" />
                            <div class="profile-ring"></div>
                        </div>
```
with:
```html
                        <div class="hero-photo-blob">
                            <img src="profileSA.svg" alt="Saadat Ali" class="profile-image" />
                        </div>
```

- [ ] **Step 4: Add/replace the corresponding CSS**

In `style.css`, remove the `.profile-image-container`, `.profile-ring` rule blocks (they're superseded), keep `.profile-image` but simplify it, and add:
```css
.hero-photo-blob {
  position: relative;
  width: 260px;
  height: 260px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-photo-blob::before {
  content: "";
  position: absolute;
  inset: -20px;
  background: linear-gradient(135deg, var(--accent-highlight), var(--accent-highlight-light));
  border-radius: 42% 58% 65% 35% / 45% 45% 55% 55%;
  opacity: 0.35;
  z-index: 0;
  animation: blobMove 8s ease-in-out infinite;
}

@keyframes blobMove {
  0%, 100% { border-radius: 42% 58% 65% 35% / 45% 45% 55% 55%; }
  50% { border-radius: 58% 42% 35% 65% / 55% 55% 45% 45%; }
}

.profile-image {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid var(--surface-color);
}

.hero-role {
  color: var(--accent-highlight);
}
```

- [ ] **Step 5: Verify markup/CSS pairing**

Run: `grep -c "hero-photo-blob" index.html style.css`
Expected: at least `1` match in each file.

Run: `grep -c "profile-ring\|profile-image-container" index.html style.css`
Expected: `0` in both (fully removed).

- [ ] **Step 6: Commit**

```bash
git add index.html style.css
git commit -m "Rebuild hero section with circular blob photo and rotating role text"
```

---

### Task 5: Rotating hero role text (JS)

**Files:**
- Modify: `script.js:397-445` (replace the `initTypingEffect` function body)

**Interfaces:**
- Consumes: `#hero-role` span from Task 4.
- Produces: nothing consumed by later tasks — self-contained.

- [ ] **Step 1: Replace `initTypingEffect`**

Replace the full `function initTypingEffect() { ... }` body (lines 400-445) with:
```javascript
function initTypingEffect() {
  const el = document.getElementById('hero-role');
  if (!el) return;

  const roles = ['Junior SQA Engineer', 'Manual Tester', 'API Tester'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const currentRole = roles[roleIndex];
    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
    el.textContent = currentRole.substring(0, charIndex);

    let delay = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      delay = 2000;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(tick, delay);
  }

  tick();
}
```

- [ ] **Step 2: Verify syntax and wiring**

Run: `grep -n "initTypingEffect()" script.js`
Expected: two matches — the function definition line and the call inside `DOMContentLoaded` (already present at line 19).

Run: `node --check script.js`
Expected: no output. If Node isn't installed, skip and note it.

- [ ] **Step 3: Commit**

```bash
git add script.js
git commit -m "Add rotating role-title typing effect to hero"
```

---

### Task 6: Reskin content-section cards (About, Education, Experience, Skills, Projects, Certifications, Interests)

**Files:**
- Modify: `style.css` — sections for `.about-section`/`.highlight-card`, `.education-section`/`.timeline*`, `.experience-section`/`.experience-card`, `.skills-section`/`.skill-category`/`.skill-tag`, `.projects-section`/`.project-card`, `.certifications-section`/`.cert-card`, `.interests-section`/`.interest-card`, plus shared `.section-label`, `.section-title`

**Interfaces:**
- Consumes: `--surface-color`, `--border-color`, `--heading-color`, `--default-color`, `--accent-highlight`, `--text-muted`, `--font-heading` from Task 1.
- Produces: nothing new — pure restyle, no markup/class renames (`index.html` for these sections is untouched).

- [ ] **Step 1: Update shared section header styles**

In `style.css`, find `.section-label` and `.section-title` and update their color/font declarations to:
```css
.section-label {
  color: var(--accent-highlight);
  font-family: var(--font-nav);
}

.section-title {
  color: var(--heading-color);
  font-family: var(--font-heading);
}
```
(Leave existing size/spacing/margin declarations in place — only change `color`/`font-family` lines, add them if absent.)

- [ ] **Step 2: Update card-style component backgrounds**

For each of these selectors — `.highlight-card`, `.experience-card`, `.skill-category`, `.project-card`, `.cert-card`, `.interest-card`, `.timeline-content` — locate the rule block in `style.css` and set/replace their `background`/`background-color` and `border` declarations to:
```css
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
```
Leave padding, border-radius, box-shadow, and layout declarations (flex/grid/margin) untouched — only background and border change.

- [ ] **Step 3: Update heading and body text colors inside cards**

For heading elements inside those cards (`.highlight-title`, `.experience-card h3`, `.category-title`, `.project-title`, `.cert-title`, `.interest-title`, `.timeline-title`), set:
```css
  color: var(--heading-color);
  font-family: var(--font-heading);
```
For body text elements (`.highlight-text`, `.experience-list`, `.project-description`, `.cert-description`, `.interest-text`, `.timeline-institution`, `.timeline-subjects`), set:
```css
  color: var(--text-muted);
```

- [ ] **Step 4: Update tag/badge elements**

For `.skill-tag`, `.tech-badge`, `.tech-tag`, `.project-badge`, set:
```css
  background-color: color-mix(in srgb, var(--accent-highlight), transparent 85%);
  color: var(--accent-highlight-light);
  border: 1px solid color-mix(in srgb, var(--accent-highlight), transparent 70%);
```

- [ ] **Step 5: Verify no light-theme leftovers remain in these sections**

Run: `grep -n "background:\s*#fff\|background-color:\s*#fff\|background:\s*white" style.css`
Expected: no matches (or only matches outside the sections touched in this task — inspect any hits before moving on).

- [ ] **Step 6: Commit**

```bash
git add style.css
git commit -m "Reskin about/education/experience/skills/projects/certifications/interests cards to dark theme"
```

---

### Task 7: Contact section and footer

**Files:**
- Modify: `style.css` — `.contact-section`, `.contact-info-card`, `.contact-item`, `.contact-icon`, `.social-link-large`, `.footer`, `.footer-*` selectors (originally lines 455-596)

**Interfaces:**
- Consumes: `--surface-color`, `--background-color`, `--accent-highlight`, `--text-muted`, `--border-color` from Task 1.
- Produces: nothing — pure restyle, no markup changes.

- [ ] **Step 1: Restyle contact card**

In `style.css`, update `.contact-info-card` to:
```css
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
```
Update `.contact-info-title` to `color: var(--heading-color); font-family: var(--font-heading);`, and `.contact-info-text`, `.contact-label`, `.contact-value` to `color: var(--text-muted);` (except `.contact-value` links keep `color: var(--accent-highlight);` on hover).

- [ ] **Step 2: Restyle contact icons and social links**

Update `.contact-icon` and `.social-link-large` backgrounds to `background-color: var(--background-color);` with `color: var(--accent-highlight);`, matching the sidebar social-link treatment from Task 2.

- [ ] **Step 3: Restyle the footer**

Update `.footer` to `background-color: var(--surface-color); border-top: 1px solid var(--border-color);`. Update `.footer-heading` to `color: var(--heading-color); font-family: var(--font-heading);`. Update `.footer-link`, `.footer-text`, `.footer-tagline`, `.footer-copyright` to `color: var(--text-muted);` with `.footer-link:hover { color: var(--accent-highlight); }`.

- [ ] **Step 4: Verify**

Run: `grep -n "\.contact-info-card\s*{" style.css -A3` and `grep -n "\.footer\s*{" style.css -A3`
Expected: both blocks show `var(--surface-color)`-based backgrounds, confirming the edit landed in the right rule (not a duplicate/typo'd selector).

- [ ] **Step 5: Commit**

```bash
git add style.css
git commit -m "Reskin contact section and footer to dark theme"
```

---

### Task 8: Final consistency pass

**Files:**
- Modify: `style.css` (sweep for any remaining light-theme color literals)
- Modify: `script.js:551-563` (`.nav-link.active`/`.mobile-link.active` injected style, now stale)

**Interfaces:**
- Consumes: all variables from Task 1; all class names from Tasks 2-7.
- Produces: nothing — cleanup only.

- [ ] **Step 1: Update the stale active-nav-link injected style in `script.js`**

Replace the `activeNavStyle.textContent` block (lines 552-562) with:
```javascript
activeNavStyle.textContent = `
  .sidebar-nav-link.active {
    color: var(--default-color);
    background-color: color-mix(in srgb, var(--accent-highlight), transparent 85%);
  }
`;
```

- [ ] **Step 2: Sweep for remaining hardcoded light-theme colors**

Run: `grep -n "#6366f1\|#4f46e5\|#818cf8\|#ec4899\|#f472b6\|#f8fafc\|#f1f5f9\|#fef3f8\|#0f172a\|#475569\|#94a3b8\|#e2e8f0" style.css script.js`
Expected: no matches. If any appear, replace them with the matching `--accent-highlight`/`--surface-color`/`--text-muted`/`--border-color` variable based on context, then re-run the grep until it's clean.

- [ ] **Step 3: Sanity-check HTML/CSS/JS are well-formed**

Run: `node --check script.js` — expected no output.
Run: `grep -o "<section" index.html | wc -l` and `grep -o "</section>" index.html | wc -l` — expected equal counts.
Run: `python3 -c "import re,sys; s=open('style.css').read(); print(s.count('{'), s.count('}'))"` — expected two equal numbers (balanced braces).

- [ ] **Step 4: Commit**

```bash
git add style.css script.js
git commit -m "Clean up remaining light-theme color references"
```

---

## Self-Review Notes

- **Spec coverage:** Task 1 → color/font system; Task 2+3 → sidebar nav (desktop + responsive); Task 4+5 → hero (blob photo + rotating text); Task 6 → all remaining content sections reskinned in place with no content changes; Task 7 → contact + footer; Task 8 → cleanup/consistency. All spec decisions (sidebar nav, rotating hero text, keep-all-sections, no assistant-side browser testing) are covered.
- **No placeholders:** every step includes literal code to write, not descriptions.
- **Type/name consistency checked:** `#hero-role` (Task 4 HTML / Task 5 JS), `#sidebar-toggle`/`#sidebar-backdrop`/`.sidebar-nav-link` (Task 2 HTML / Task 3 JS/CSS), `--accent-highlight` (Task 1 CSS var, reused in Tasks 4/6/7/8) all match exactly across tasks.
