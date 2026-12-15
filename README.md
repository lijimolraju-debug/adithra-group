# Adithra Group — Static Website

A 100% static, lightweight website for **Adithra Group** — an engineering and technology company delivering electronic, instrumentation, automation and system integration solutions.

Built with plain **HTML5, CSS3 and Vanilla JavaScript**. No frameworks. No backend. No database. Deployable to any static host.

---

## Table of Contents

1. [Project Structure](#1-project-structure)
2. [Running Locally](#2-running-locally)
3. [Changing Company Information](#3-changing-company-information)
4. [Changing the Logo](#4-changing-the-logo)
5. [Replacing Images](#5-replacing-images)
6. [Configuring the Contact Email](#6-configuring-the-contact-email)
7. [Web3Forms / Formspree Setup](#7-web3forms--formspree-setup)
8. [Deploy on GoDaddy](#8-deploy-on-godaddy)
9. [Deploy on Netlify](#9-deploy-on-netlify)
10. [Deploy on Vercel](#10-deploy-on-vercel)
11. [Changing the Domain](#11-changing-the-domain)
12. [Updating SEO Metadata](#12-updating-seo-metadata)
13. [Values to Change Before Production](#13-values-to-change-before-production)

---

## 1. Project Structure

```
adithra-group/
│
├── index.html          # Home
├── about.html          # About Us
├── services.html       # Services (8 detailed services)
├── solutions.html      # Products & Solutions
├── industries.html     # Industries We Serve
├── why-us.html         # Why Adithra Group
├── contact.html        # Contact + enquiry form
│
├── css/
│   ├── style.css       # Core design system, layout & components
│   └── responsive.css  # Breakpoints (1440, 1024, 768, 480)
│
├── js/
│   ├── main.js         # Nav, sticky header, scroll reveal
│   └── contact-form.js # Contact form validation + submission
│
├── assets/
│   ├── images/         # Place og-image.jpg, photos, etc. here
│   └── icons/          # Optional icon overrides
│
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## 2. Running Locally

The site is fully static — you can open any page directly in a browser.

For the contact form and best local development experience, serve the folder over HTTP:

```bash
# Python 3
python -m http.server 8080

# or Node
npx serve .
```

Then visit `http://localhost:8080`.

---

## 3. Changing Company Information

**Company name & tagline** — search all HTML files for:

- `ADITHRA GROUP` (logo text)
- `Engineering & Technology Solutions` (tagline)

Update them consistently in every `.html` file.

**Hero headline & lead** — edit in `index.html` (section `.hero`):

```html
<h1>Engineering Ideas into <span class="accent">Reliable Solutions</span></h1>
<p class="hero-lead">Adithra Group provides electronic, instrumentation...</p>
```

**Contact details** — appear in every page's `<footer>` and on `contact.html`. Search for:

- `info@YOURDOMAIN.com`
- `+91 XXXXX XXXXX`
- `[OFFICE ADDRESS]`
- Working hours line

Replace with actual values.

---

## 4. Changing the Logo

The logo is currently a text logo with a coloured mark tile. There are two ways to swap it:

**Option A — keep text, change letter/colour:**
Edit `.brand-mark` in `css/style.css` (change the gradient), and change the letter "A" in each HTML file's `<span class="brand-mark">`.

**Option B — insert an image logo:**
Drop `assets/images/logo.svg` (or PNG) into the project, then in each HTML file replace:

```html
<a href="index.html" class="brand" aria-label="Adithra Group — Home">
    <span class="brand-mark" aria-hidden="true">A</span>
    <span class="brand-text">…</span>
</a>
```

with:

```html
<a href="index.html" class="brand" aria-label="Adithra Group — Home">
    <img src="assets/images/logo.svg" alt="Adithra Group" style="height:42px;width:auto;">
</a>
```

The header layout is designed so this swap needs no CSS changes.

---

## 5. Replacing Images

The site currently uses inline SVG illustrations (no photo dependencies). To use photographs instead:

1. Add your image to `assets/images/`.
2. Replace the relevant inline `<svg>...</svg>` block in the HTML with:
   ```html
   <img src="assets/images/your-image.jpg" alt="Descriptive alt text" loading="lazy">
   ```
3. For the Open Graph share image, add `assets/images/og-image.jpg` (1200×630 recommended) — every HTML file already references it in its `<meta property="og:image">` tag.

Optimize images to WebP/JPEG (<200 KB each) for fast loading.

---

## 6. Configuring the Contact Email

The contact form on `contact.html` uses **Web3Forms** by default (no backend needed, form data is emailed to you).

Open `contact.html` and find the form:

```html
<form class="contact-form" action="https://api.web3forms.com/submit" method="POST" novalidate>
    <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY">
    ...
</form>
```

Replace `YOUR_WEB3FORMS_ACCESS_KEY` with the key you receive after signup at [https://web3forms.com](https://web3forms.com). All submissions will be delivered to the email you register there.

---

## 7. Web3Forms / Formspree Setup

### Option A — Web3Forms (recommended for simple setup)

1. Go to [https://web3forms.com](https://web3forms.com).
2. Enter your email — you'll receive an **access key**.
3. Open `contact.html` and replace `YOUR_WEB3FORMS_ACCESS_KEY` with your key.
4. Done. Test the form; enquiries arrive at your registered email.

### Option B — Formspree

1. Sign up at [https://formspree.io](https://formspree.io) and create a form. You'll get a **Form ID** (e.g., `xyzabcd`).
2. In `contact.html`, change the form's `action`:
   ```html
   <form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" novalidate>
   ```
3. Remove the `access_key` hidden input line.
4. Save and test.

### Option C — EmailJS

For EmailJS you'd need slight changes to `js/contact-form.js` — refer to EmailJS docs for the browser SDK integration.

**Security note:** Web3Forms & Formspree access keys are meant for client-side use and are not sensitive secrets. Never place private/server API keys in HTML or JS.

---

## 8. Deploy on GoDaddy

GoDaddy shared hosting uses **cPanel / File Manager**.

1. Log in to your GoDaddy account → cPanel → **File Manager**.
2. Open `public_html/`.
3. Delete any default index / placeholder files.
4. Upload the **contents** (not the folder itself) of the `adithra-group/` project — you should end up with `public_html/index.html`, `public_html/css/`, `public_html/js/` etc.
5. Point your domain's DNS to your GoDaddy hosting (usually automatic).
6. Visit `https://yourdomain.com` — the site is live.

---

## 9. Deploy on Netlify

**Drag-and-drop (fastest):**

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the entire `adithra-group/` folder onto the page.
3. Netlify assigns you a temporary URL like `random-name.netlify.app`. In Site settings → Domain, add your custom domain.

**Git-based (recommended for updates):**

1. Push the folder to a GitHub/GitLab repo.
2. In Netlify → "Add new site" → "Import from Git" → pick the repo.
3. **Build command:** leave empty. **Publish directory:** `.` (project root).
4. Deploy.

---

## 10. Deploy on Vercel

1. Push project to GitHub.
2. Go to [https://vercel.com](https://vercel.com) → **New Project** → import the repo.
3. **Framework preset:** Other. **Build command:** leave empty. **Output directory:** leave empty (or `.`).
4. Deploy.

Alternatively, use the Vercel CLI:
```bash
npm i -g vercel
cd adithra-group
vercel
```

---

## 11. Changing the Domain

Search-and-replace `https://www.example.com` across the project — it appears in:

- Every HTML file: `<link rel="canonical">`, `<meta property="og:url">`
- `robots.txt` (Sitemap line)
- `sitemap.xml` (every `<loc>`)

Use your host's DNS settings to point your real domain (e.g. `www.adithragroup.com`) to the deployment.

---

## 12. Updating SEO Metadata

Each page has its own `<title>`, `<meta name="description">`, canonical URL and Open Graph tags in the `<head>` section.

Edit them per page for best SEO. Recommended lengths:

- Title: 50–60 characters
- Description: 140–160 characters

If you add new pages, remember to add them to `sitemap.xml`.

---

## 13. Values to Change Before Production

Search the project for and replace each of the following placeholders:

| Placeholder | Where | Replace with |
|---|---|---|
| `YOUR_WEB3FORMS_ACCESS_KEY` | `contact.html` | Your Web3Forms key |
| `YOURDOMAIN.com` | all HTML footers + contact page | Your real domain |
| `info@YOURDOMAIN.com` | all HTML footers + contact page | Your actual info email |
| `+91 XXXXX XXXXX` | all HTML footers + contact page | Your real phone |
| `[OFFICE ADDRESS]` | all HTML footers + contact page | Your office address |
| `https://www.example.com` | every HTML, `robots.txt`, `sitemap.xml` | Your live URL |
| Social media links | Add to footer only if you have real profiles |

Optional additions:

- `assets/images/og-image.jpg` — 1200×630 image for social sharing.
- `assets/images/logo.svg` — brand logo image if you want to replace the text logo.

---

## Design Notes

- **Colors** are defined as CSS variables at the top of `css/style.css` (`--primary`, `--accent`, etc.) — change them there to re-theme the whole site.
- **Typography** uses [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts.
- **Animations** are subtle and respect `prefers-reduced-motion`.
- **Accessibility**: semantic HTML, keyboard-accessible nav, skip link, form labels, focus rings, ARIA where needed.
- **No console errors, no external JS libraries, no analytics** — add your own analytics tag if needed.

---

## License

Content and design © Adithra Group. Code provided for the Adithra Group website project.
