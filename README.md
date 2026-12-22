# Saad Shaikh — Full-Stack Developer Portfolio

A modern, high-performance, component-based developer portfolio engineered with **React 18**, **Vite**, **Tailwind CSS**, and **Lucide Icons**. Architected according to industry-standard modular patterns to showcase dual-stack expertise across **MERN Stack Development** and **Java Full-Stack Development** with a refined dark aesthetic, zero-layout-shift auto-typing, normalized 16:9 screenshot galleries, accessible navigation, and comprehensive technical SEO.

**Live Website:** [https://saadshaikh-portfolio.netlify.app/](https://saadshaikh-portfolio.netlify.app/)  
**GitHub Repository:** [https://github.com/saadshaikh12312/saad-shaikh-portfolio](https://github.com/saadshaikh12312/saad-shaikh-portfolio)

---

## 📁 Project Architecture & Directory Structure

```text
saad-shaikh-portfolio/
├── public/                                  # Static public assets served directly by Vite
│   ├── favicon.png                          # Primary 192x192 circular favicon (Google Search optimal)
│   ├── favicon-96.png                       # 96x96 circular favicon
│   ├── favicon-48.png, favicon-32.png       # Standard browser favicon resolutions
│   ├── favicon.ico                          # Multi-resolution ICO (16x16, 32x32, 48x48)
│   ├── apple-touch-icon.png                 # 180x180 iOS home screen touch icon
│   ├── og-image.png                         # High-resolution (1200x630) social sharing preview card
│   ├── robots.txt                           # Crawl rules for Googlebot, Googlebot-Image, & Googlebot-Favicon
│   ├── sitemap.xml                          # XML Sitemap with Google image metadata namespace
│   ├── saad-shaikh-profile.webp             # High-resolution (800x800) WebP profile photo
│   ├── saad-shaikh-profile-400.webp         # Mobile-optimized (400x400) WebP profile photo
│   ├── saad-shaikh-profile.jpg              # JPEG fallback profile photo
│   ├── images/                              # Lossless WebP screenshots + small -thumb.webp previews
│   │   ├── bookloop/                        # Screenshots for BookLoop platform
│   │   │   ├── 01-browse-books.webp          # Available books catalog & filter view
│   │   │   ├── 02-landing.webp               # Landing banner & student marketplace view
│   │   │   └── 03-add-book.webp              # Add/Host book listing form view
│   │   └── wonderlust/                      # Screenshots for Wonderlust platform
│   │       ├── 01-home-explore.webp          # Explore listings & category filter bar
│   │       ├── 02-listing-details.webp       # Accommodation details & pricing view
│   │       ├── 03-mapbox.webp                # Interactive Mapbox geolocation view
│   │       ├── 04-add-listing.webp           # Add new listing creation form
│   │       ├── 05-update-listing.webp        # Edit/Update listing view
│   │       ├── 06-signup.webp                # User registration view
│   │       ├── 07-login.webp                 # User authentication view
│   │       └── 08-reviews.webp               # Review & 5-star rating subsystem
│   └── resume/                              # Official downloadable PDF resume
│       └── SaadResume_MERN.pdf
│
├── src/                                     # Application source code
│   ├── app/                                 # Core application shell & mounting
│   │   ├── App.jsx                          # Main page composition; content renders without a timed intro
│   │   └── main.jsx                         # React 18 root mounting & global style imports
│   │
│   ├── components/                          # Reusable, domain-agnostic UI building blocks
│   │   ├── layout/                          # Structural layout primitives
│   │   │   ├── Navbar.jsx                   # Sticky header with active scroll-spy & mobile drawer
│   │   │   ├── Footer.jsx                   # Compact footer with branding, nav links, & socials
│   │   │   ├── Container.jsx                # Responsive 7XL centered container with standard padding
│   │   │   └── SectionWrapper.jsx           # Section container standardizing vertical rhythm & IDs
│   │   │
│   │   ├── common/                          # Shared presentation elements
│   │   │   ├── Button.jsx                   # Polymorphic button/anchor supporting primary/secondary/peach
│   │   │   ├── SectionHeading.jsx           # Standardized eyebrow badge, title, & descriptive text
│   │   │   ├── SocialLinks.jsx              # Accessible list of social media connection links
│   │   │   ├── IconLink.jsx                 # Accessible icon anchor with screen-reader labels
│   │   │   ├── BackToTop.jsx                # Smooth scroll-to-top action button
│   │   │   └── Icons.jsx                    # Custom SVG icons (GitHub, LinkedIn, LeetCode)
│   │   │
│   │   ├── ui/                              # Repeatable data-driven cards and dialogs
│   │   │   ├── ProjectCard.jsx              # 16:9 carousel preview, modal trigger, & tech badges
│   │   │   ├── ProjectScreenshotDialog.jsx  # Accessible native modal for project screenshots
│   │   │   ├── SkillCard.jsx                # Categorized skill badges & category counters
│   │   │   ├── ExperienceCard.jsx           # Work experience timeline card with focus tags
│   │   │   └── EducationCard.jsx            # Academic credentials card with CGPA/percentage pills
│   │   │
│   │   └── feedback/                        # User experience & interaction feedback
│   │       └── CustomCursor.jsx             # Decorative cursor ring; native pointer stays available
│   │
│   ├── sections/                            # Page-level domain sections
│   │   ├── Hero/
│   │   │   ├── Hero.jsx                     # Hero greeting, narrative, action CTAs, & social strip
│   │   │   ├── Hero.css                     # Scoped section styles
│   │   │   ├── Typewriter.jsx               # Zero-layout-shift auto-typing role animation
│   │   │   └── ProfileVisual.jsx            # Circular photo portrait with orbital tech badges
│   │   ├── About/About.jsx                  # Editorial bio & 4-card capability grid
│   │   ├── Skills/Skills.jsx                # Filterable technical competencies matrix
│   │   ├── Projects/Projects.jsx            # Featured applications with full lightbox screenshot modal
│   │   ├── Experience/Experience.jsx        # Professional work & mentorship timeline
│   │   ├── Education/Education.jsx          # Academic background, university details, & CGPA scores
│   │   └── Contact/Contact.jsx              # EmailJS message form, copy email, & quick links
│   │
│   ├── data/                                # Clean separation of content from presentation
│   │   ├── personal.js                      # Core personal details, narrative, and photo paths
│   │   ├── navigation.js                    # Navigation links and section anchor IDs
│   │   ├── skills.js                        # Categorized technical skills data
│   │   ├── projects.js                      # Wonderlust & BookLoop data, features, and links
│   │   ├── experience.js                    # Teaching Assistant professional experience data
│   │   ├── education.js                     # B.Sc. Computer Science & HSC academic records
│   │   └── socialLinks.js                   # External profile URLs and icon identifiers
│   │
│   ├── hooks/                               # Custom stateful React hooks
│   │   ├── useActiveSection.js              # Viewport scroll-spy tracking for navbar highlight
│   │   └── useReducedMotion.js              # Accessibility detection for user motion preferences
│   │
│   ├── utils/                               # Helper utilities & constants
│   │   ├── constants.js                     # Scroll offsets, cooldowns, and timing configurations
│   │   └── helpers.js                       # Reusable `cn` class joiner and `scrollToSection` helper
│   │
│   ├── styles/                              # Centralized styling architecture
│   │   ├── index.css                        # Entry stylesheet importing Tailwind & custom layers
│   │   ├── globals.css                      # Base tokens, scrollbar, cards, and mobile responsiveness
│   │   └── animations.css                   # Keyframe animations and reduced-motion rules
│   │
│   └── lib/                                 # Third-party service clients
│       └── contactApi.js                    # Client for the server-side contact endpoint
│
├── .env.example                             # Template for required environment variables
├── .gitignore                               # Standard Git ignore rules
├── index.html                               # HTML5 entry template with SEO, JSON-LD, & font links
├── netlify.toml                             # Netlify deployment and security headers
├── package.json                             # Dependencies, scripts, and package metadata
├── package-lock.json                        # Locked dependency graph
├── postcss.config.js                        # PostCSS configuration for Tailwind CSS
├── tailwind.config.js                       # Theme colors, typography, and utility extensions
├── vite.config.js                           # Vite build and dev-server configuration
└── README.md                                # Comprehensive project documentation
```

---

## 🛠️ Technology Stack & Dependencies

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | [React](https://react.dev/) | `^18.3.1` | Component-driven UI architecture and declarative state |
| **Build Tool** | [Vite](https://vitejs.dev/) | `^6.4.6` | Fast ESM development server & optimized Rollup production builds |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | `^3.4.11` | Utility-first CSS framework with customized design tokens |
| **Post-Processing** | [PostCSS](https://postcss.org/) & [Autoprefixer](https://github.com/postcss/autoprefixer) | `^8.4.47` / `^10.4.20` | CSS transformation and cross-browser vendor prefixing |
| **Icons** | [Lucide React](https://lucide.dev/) | `^1.16.0` | Minimalist SVG icons for UI actions, tech tags, and controls |
| **Form Service** | [EmailJS](https://www.emailjs.com/) | REST API | Server-side email dispatch via Netlify Functions |
| **Typography** | [Google Fonts](https://fonts.google.com/) | CDN | `Plus Jakarta Sans` (Body & Headings) and `JetBrains Mono` (Code & Meta) |

---

## 🎨 Design System Tokens

The portfolio adheres to a charcoal foundation with soft coral-orange accents:

| Token Name | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Main Background** | `#0A0E14` | Primary site background |
| **Card Surface** | `#11151C` | Default card and container background |
| **Elevated Surface** | `#161B23` | Card hover and active states |
| **Primary Accent** | `#F05335` | Primary buttons, active highlights, and emphasis |
| **Soft Accent** | `#FF986B` | Secondary borders, dots, and typographic highlights |
| **Peach Accent** | `#FFB58F` | Resume CTA button background |
| **Primary Text** | `#F8FAFC` | Main headings and high-contrast labels |
| **Secondary Text** | `#CBD5E1` | Paragraphs and body descriptions |
| **Muted Text** | `#94A3B8` | Metadata, tags, and timestamps |
| **Subtle Border** | `#252D38` | Default card borders, dividers, and input borders |
| **Success Indicator** | `#34D399` | Availability badge and status indicators |

---

## ⚙️ Environment Variables

The contact form sends messages through the Netlify Function at `POST /api/contact`. Configure the following server-side variables in an ignored `.env` file for local development and in Netlify's Functions environment for production:

```env
# EmailJS server-side configuration
PORTFOLIO_EMAILJS_SERVICE_ID=your_emailjs_service_id
PORTFOLIO_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
PORTFOLIO_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
PORTFOLIO_EMAILJS_PRIVATE_KEY=your_emailjs_private_key
```

A reference template is provided in [.env.example](file:///.env.example).

### Contact API migration

1. Copy the existing service ID, template ID, and public key into the new server-side variables. Obtain the private key from your EmailJS account.
2. In EmailJS **Account > Security**, temporarily choose **Hybrid** API access while verifying a deployment preview. This keeps the existing live browser form available during migration.
3. Configure the four variables on Netlify for production and deploy previews. They must be available to Functions, without the `VITE_` prefix.
4. After verifying the new contact endpoint and publishing the updated portfolio, change EmailJS API access to **Server-side**. This prevents direct browser submissions to EmailJS. Remove the old `VITE_EMAILJS_*` variables when the migration is verified.

Netlify limits contact requests to two per 180 seconds per IP and domain. The form also retains its five-minute browser cooldown. The same field validation runs in the browser and the server, and provider errors are handled without disclosing credentials.

---

## 💻 Local Development & Build Commands

### Prerequisites
- **Node.js**: `v20.9.0` or higher (Node 22 or 24 recommended)
- **npm**: `v9.0.0` or higher

### 1. Clone & Install
```bash
git clone https://github.com/saadshaikh12312/saad-shaikh-portfolio.git
cd saad-shaikh-portfolio
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The application will be accessible at [http://localhost:3000](http://localhost:3000).

### 3. Production Build
```bash
npm run build
```
Builds the optimized production bundle to the `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```
Serves the `dist/` build locally to verify production assets and routing.

### 5. Contact Validation Tests
```bash
npm test
```
Runs the contact validation, contact API, chatbot, and project-image tests with Node.js's built-in test runner.

---

## Portfolio chat API

The chat widget opens from the **Ask about Saad** button and uses a Netlify
Function at `POST /api/chat`. Send
`{ "message": "Which project uses Mapbox?" }` as JSON to receive a JSON object
with a `reply`. To continue a conversation, include a `history` array with up to
three completed exchanges, in order. Each entry has a `role` of `"user"` or
`"assistant"` and a `text` string.

The function sends selected public facts from `src/data` to Gemini 3.5 Flash-Lite.
It asks Gemini to combine project implementation details, skills, and experience
to explain strengths and technology choices using documented evidence. Visitors
are directed to the Contact section for direct contact details.
Netlify is configured to allow six requests per minute
per IP and domain. Google also applies project-level quotas.
Netlify's edge rate-limit enforcement can take up to ten seconds after a client
crosses the configured threshold.

For local development, set `PORTFOLIO_GEMINI_API_KEY` in an ignored `.env` or `.env.local`
file using an API key from a free-tier Gemini project, then run `npm run dev`.
Vite also accepts the existing `GEMINI_API_KEY` variable as a local-only alias.
Open the portfolio and click **Ask about Saad**. The development server invokes
the same chat handler as Netlify, without Netlify's deployed rate limiter.

For a direct local smoke test, set `PORTFOLIO_GEMINI_API_KEY` in an ignored `.env.local`
file using an API key from your free-tier Google AI Studio project. From the
repository root, invoke the function directly with Node:

```powershell
@'
import chat from './netlify/functions/portfolio-chat.mjs';

const response = await chat(new Request('http://localhost/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: 'Which project uses Mapbox?' }),
}));
console.log(response.status, await response.json());
'@ | node --env-file=.env.local --input-type=module
```

For a Netlify preview, set the same variable through Netlify's environment
settings for that deploy context. Keep the key out of Git and client-side
variables. The direct Node smoke test skips Netlify routing and rate limiting.
Google may use free-tier prompts and responses to improve its products. Use
public portfolio questions and avoid entering personal or sensitive information.
See [Gemini pricing](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite)
and [rate limits](https://aistudio.google.com/docs/rate-limits).

## 🚀 Deployment Guide

### Netlify (Configured via `netlify.toml`)
This project includes a [netlify.toml](file:///netlify.toml) configured for continuous deployment:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```
Pushing to the designated production branch triggers an automatic build on Netlify. Server-side environment variables (`PORTFOLIO_EMAILJS_*` and `PORTFOLIO_GEMINI_API_KEY`) should be configured in **Site configuration > Environment variables**.

The portfolio uses hash navigation. Unrecognized paths return the custom `404.html` instead of rewriting every path to the portfolio.

### Vercel
```bash
npx vercel
```

### GitHub Pages
Configure GitHub Actions with standard Vite static output targeting the `dist` directory.

---

## 🔍 Technical SEO & Performance Highlights

- **Flat visual design:** Solid dark surfaces, a single peach-orange accent, consistent borders and readable typography; no CSS color gradients or decorative glow overlays.

- **Screenshot optimization:** 760px-wide WebP card previews and 160px-wide thumbnails keep gallery browsing lightweight. Full-resolution lossless WebP screenshots load when expanded.
- **First-visit startup:** The animated intro is dismissed when React renders and the profile portrait decodes, with a bounded portrait wait and a recovery message if startup fails. Repeat visits in the same session skip the intro.
- **Static pre-rendering:** The build generates the portfolio's content into `dist/index.html`. React hydrates the HTML in the browser, while content remains readable even when JavaScript is unavailable.
- **Usable cursor:** Decorative ring only for a fine mouse pointer, with native cursors retained and reduced-motion preferences respected.
- **Centralized profile:** Profile text and capability data live in `src/data/personal.js`, separate from presentation components.

- **Structured Data:** Person & WebSite entities configured via Schema.org JSON-LD in `index.html`.
- **Open Graph & Twitter Cards:** Comprehensive 1200×630 branded preview metadata (`og-image.png`).
- **Favicon Ecosystem:** Clean, borderless circular photo favicon with transparent alpha canvas, sized at standard Google Search multiples (192×192, 96×96, 48×48) and Apple Touch (180×180).
- **Robots Directives:** Explicit allowances for `Googlebot`, `Googlebot-Image`, and `Googlebot-Favicon` in `public/robots.txt`.
- **Accessibility:** `prefers-reduced-motion` detection in custom hooks, keyboard-accessible navigation and screenshot dialogs with Escape dismissal, focus restoration, and semantic HTML throughout.

---

## 📄 License & Attribution

Designed and engineered by **Saad Shaikh** (2026).  
Licensed under the [MIT License](file:///LICENSE).
