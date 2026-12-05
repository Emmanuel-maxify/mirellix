# Mirellix website

React 19, Vite, Tailwind CSS 4, Motion, Swiper and Lenis. Every route is pre-rendered to static HTML.

## Run it

Needs Node 20.19+ or 22.12+.

    npm install
    cp .env.example .env     # fill in your details
    npm run dev              # local development
    npm run build            # production build in dist/
    npm run preview          # serve dist/ locally

`npm run build:preview` makes a portable hash-routed copy in `dist-preview/` for sharing mock-ups. Do not deploy that copy to your domain.

## Configure (.env)

| Variable | Purpose |
|---|---|
| VITE_SITE_URL | Your domain. Used for canonical URLs, social tags, structured data and the sitemap. |
| VITE_FORM_ENDPOINT | URL that accepts a JSON POST, e.g. a Formspree form URL or https://api.web3forms.com/submit |
| VITE_FORM_ACCESS_KEY | Only for services that need a key (Web3Forms). It is visible in the browser. |
| VITE_CONTACT_EMAIL, VITE_WHATSAPP | Shown in contact, footer and form fallbacks. |
| VITE_BOOKING_URL | Optional scheduling link. |
| VITE_INSTAGRAM, VITE_LINKEDIN, VITE_X | Social profile URLs. |

Variables are read at build time, so rebuild after changing them.

The form reports success only when the service replies with a 2xx status (and not `success: false`). With no endpoint it says the enquiry was **not** sent and offers copy, email and WhatsApp options. Send yourself a real test after connecting it, and turn on the service's spam protection.

## Edit content

| What | File |
|---|---|
| Business details, navigation | src/config/site.js |
| Projects and case studies | src/content/projects.js |
| Services | src/content/services.js |
| Process, principles, founder, testimonials | src/content/studio.js |
| Page titles, descriptions, structured data | src/lib/seo.js |
| Colours, type, components | src/styles/index.css |
| Privacy policy | src/pages/Privacy.jsx |

New project: add an object to `projects.js` and two images per project in `public/img/work/` named `<key>-1-800.webp`, `<key>-1-1600.webp`, `<key>-2-800.webp`, `<key>-2-1600.webp` (16:11). Use `kind: 'Client'` for real work (then update the "Type" wording in `src/pages/Project.jsx`, which currently covers Concept and Internal) and add `outcomes` only when verified.

Portrait: `public/img/portrait-*` is the photograph as shot (face, skin and hair unfiltered; only the cut-out edge is tidied). `portrait-blue-*` is the same photo with the jacket recoloured for the hero comparison slider and the About button. To rebuild: `python3 art-source/portrait.py cutout.png public/img/` (needs Pillow, NumPy and OpenCV, a 1024x1536 transparent PNG; the jacket mask is drawn for the current photo).

Sliders (Swiper, MIT licence): `Showcase.jsx` (parallax project slider), `ServiceDeck.jsx`, `CardStack.jsx` (cards effect), `Testimonials.jsx` (creative effect). No paid UI Initiative components are included; if you buy one, check its licence before adding it.

The hero status line is `studioStatus` in `src/content/studio.js`. Keep it true. The numbers in `Proof.jsx` are counted from the site itself; if you add analytics or cookies, remove the "0 trackers" card.

## Deploy

Upload `dist/` to any static host. Netlify, Vercel and Cloudflare Pages: build command `npm run build`, output folder `dist`, and set the variables in the dashboard. Routes are real folders, so no rewrite-everything rule is needed; `404.html` handles unknown URLs. Cache `/assets/*` for a year (filenames are hashed). Hosting under a sub-folder needs a changed `base` and router basename.

## Design system

- Identity: the mark is an M made of one shape and its reflection. The idea: what people see should match what the business has built.
- One blue family: Ink #050A1F, Navy #0B1744, Line #243A80, Frost #F2F7FF, Mist #B6C6F2, Sky #47C8FF, Electric #0F5BFF. Project artwork keeps its own palettes.
- Archivo set wide and heavy for headlines, Geist for reading and interface.
- Motion respects "reduce motion"; autoplay and the moving ribbons can be paused.
- Art sources: `art-source/brand.py` (identity boards, share image), `art-source/recolour.py` (3D forms; reads the original renders and may need its input path edited).

## SEO

Per-route titles, descriptions, canonicals, Open Graph, JSON-LD (Organization, WebSite, WebPage, BreadcrumbList, Service, CreativeWork), sitemap.xml and robots.txt. `ProfessionalService`/`LocalBusiness` is left out until there is a real public address or service area to state.

Keyword focus by page: home (digital agency); /services/website-design-development (website design and development, business website development); /services/brand-identity-design (brand identity design); /services/ui-ux-design (UI/UX design). Add Nigerian city terms only where you actually serve and can write useful local content. After launch, submit the sitemap in Google Search Console and measure Core Web Vitals on the live domain.

## Before launch

- [ ] Confirm founder name and title ("Max", "Founder, Mirellix") and write the founder story
- [ ] Confirm "based in Nigeria", the remote-work FAQ and the working principles are true for you
- [ ] Confirm the hero status line ("Open to new project enquiries")
- [ ] Confirm which services you really offer, and what "support window" means
- [ ] Domain (VITE_SITE_URL)
- [ ] Form service and key; a real test submission
- [ ] Business email, WhatsApp number, social links, optional booking link
- [ ] Real testimonials with permission, or remove the section (`testimonials = []`)
- [ ] Real client work when available
- [ ] Privacy policy bracketed items, reviewed
- [ ] Check the Mirellix name and mark for trademark and domain availability
- [ ] Check the concept project names (Northquay, Alder Hall, Sunmade, Clearbook) do not clash with real businesses you would rather avoid
- [ ] Test on real iOS and Android devices, Safari and Firefox, and with a screen reader
