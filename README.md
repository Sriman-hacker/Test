# D. Harikesavan — Academic & Research Portfolio

A complete, production-ready **React + Vite** academic and research portfolio website for **D. Harikesavan**, Ph.D. Research Scholar (Full Time), Department of Commerce, Presidency College, Chennai.

Built with an original editorial deep-navy, royal-blue, white, and antique-gold visual identity, responsive navigation across desktop and mobile, structured academic data modules, filterable archives, downloadable public Academic CV PDF, SEO metadata, and zero-config Vercel deployment compatibility.

---

## Tech Stack

- **Framework:** React 18 + Vite 6
- **Language:** JavaScript (ES6+), HTML5, CSS3
- **Icons:** Lucide React
- **Styling:** Well-organized custom CSS design system (`src/index.css`) with CSS variables, fluid typography, alternating dark/light editorial sections, print stylesheet, and `prefers-reduced-motion` support
- **Hosting:** Ready for Vercel automatic GitHub deployments (`dist/` output directory)

---

## Project Structure

```text
d-harikesavan-portfolio/
├── index.html                    # SEO, Open Graph, Twitter Card & Schema.org Person data
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json                   # Vercel Vite preset + cache headers
├── .gitignore
├── README.md
├── public/
│   ├── favicon.svg               # DH monogram favicon
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── images/
│   │   ├── harikesavan-portrait.webp
│   │   └── harikesavan-portrait.jpg
│   └── documents/
│       └── D-Harikesavan-CV.pdf  # Privacy-safe 3-page public Academic CV PDF
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── Footer.jsx
    │   ├── SectionHeading.jsx
    │   ├── PublicationCard.jsx
    │   └── ContactForm.jsx
    ├── sections/
    │   ├── About.jsx
    │   ├── Education.jsx
    │   ├── Research.jsx
    │   ├── Publications.jsx
    │   ├── Patents.jsx
    │   ├── Conferences.jsx
    │   ├── Workshops.jsx
    │   ├── Skills.jsx
    │   ├── Achievements.jsx
    │   ├── Memberships.jsx
    │   ├── Gallery.jsx
    │   └── Contact.jsx           # Includes #cv Download Academic CV & #contact
    └── data/
        ├── profile.js            # Identity, bio, interests, skills, stats, links, siteUrl
        ├── education.js          # Academic qualifications timeline
        ├── publications.js       # Journals, conference proceedings, edited book chapters
        ├── patents.js            # Published Indian Patent Office applications & disclaimer
        ├── conferences.js        # 21 itemized paper presentations (2021–2026)
        └── activities.js         # 25 itemized workshops/FDPs/webinars + gallery slots
```

---

## Local Installation & Verification

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build production bundle into dist/
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Editing Content & Replacing Assets

All academic records live inside `src/data/` so future updates require editing only structured JS files:

1. **Profile, Bio, Interests, Skills & Links:** `src/data/profile.js`
2. **Education:** `src/data/education.js`
3. **Publications:** `src/data/publications.js` (add verified `doi`, `externalUrl`, or `pdfUrl` fields when available—leave `null` when unavailable)
4. **Patents:** `src/data/patents.js` (update status only once official grant certificates are verified)
5. **Conferences:** `src/data/conferences.js`
6. **Workshops, FDPs & Gallery:** `src/data/activities.js`
7. **Academic CV PDF:** Replace `public/documents/D-Harikesavan-CV.pdf` whenever updating the CV.
   > **Privacy Note:** The bundled public PDF omits private identifiers from the source CV (date of birth, parent name, full residential address, phone number, and APAAR ID).
8. **Gallery Photographs & Certificates:** Add genuine `.jpg`/`.webp` files into `public/images/gallery/` and set `imageSrc: '/images/gallery/your-file.jpg'` on the matching entry in `src/data/activities.js`.

---

## Updating Your Custom Domain (SEO & Sitemap)

When connecting a custom domain on Vercel, update the domain string `https://d-harikesavan-portfolio.vercel.app` in:

- `src/data/profile.js` (`siteConfig.siteUrl`)
- `index.html` (`<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, and JSON-LD `url`/`image`)
- `public/sitemap.xml`
- `public/robots.txt`

To verify with **Google Search Console**, uncomment the `google-site-verification` meta tag in `index.html` and paste your verification token.

---

## Uploading to GitHub

```bash
git init
git add .
git commit -m "Initial commit: D. Harikesavan academic portfolio"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/d-harikesavan-portfolio.git
git push -u origin main
```

`.gitignore` excludes `node_modules/`, `dist/`, `.env*`, and `.vercel/`.

---

## Deploying to Vercel

| Setting | Value |
|---|---|
| Framework Preset | `Vite` |
| Root Directory | `./` |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Click **Add New → Project** and import `d-harikesavan-portfolio`.
3. Confirm the build settings above (`vercel.json` is preconfigured).
4. Click **Deploy**. Every future push to `main` triggers an automatic rebuild and deployment.

---

## Data Integrity & Privacy Principles

- Ph.D. status is clearly represented as **Pursuing (Full Time)**.
- Patent entries (`202341007331 A` and `202341040383 A`) are accurately represented as **Application Published** (not granted) until grant certificates are independently verified.
- No DOIs, ISBNs, external publisher URLs, proficiency percentages, or conference photos have been fabricated.
- Private personal data (DOB, parent name, residential address, mobile number, APAAR ID) is excluded from both the website and the bundled public CV PDF.
- The contact form uses client-side validation, a hidden honeypot spam trap, and a cooldown guard to prepare a pre-filled `mailto:` draft to `harikesavanvenus@gmail.com` without requiring a backend server.
