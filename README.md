# Taskip Homepage (standalone)

The new Taskip homepage, built from the "Taskip Redesign" Figma file, as a small
Next.js project of its own. It does not need the main taskip-next repo, GitHub
access or any `.env.local` file.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## What is inside

```
app/
  layout.tsx                 Root layout: page title/SEO tags, fonts, promo bar
  globals.css                Tailwind v4 theme (colors, fonts, breakpoints)
  (homepage)/
    page.tsx                 The homepage: lists the sections in Figma order
    _sections/               One folder per section (navbar, hero, FAQ, footer...)
    _ui/                     Shared pieces: buttons, tabs, headings, layout helpers
    _content/home.ts         All the text and data shown on the page
    _content/assets.ts       Paths of every image and icon
    _components/             Promo bar
    _mockups/                Shared pieces for the product screens (see below)
  _components/               Promo bar countdown parts
data/, lib/                  Menu data and site constants used by the navbar/footer
public/images/home/          Original images and icons exported from Figma
public/fonts/                Inter Tight and JetBrains Mono (the app screens use Inter,
                             from the @fontsource-variable/inter package)
```

### Animations

- **Hero logos**: `_sections/hero/ToolOrbit.tsx`. The logos glide along the arc, turn white
  after passing the Taskip tile, and loop. Clicking the tile gives a short speed burst.
  Speeds and timings are the constants at the top of the file.
- **Globe**: `_sections/languages/` (`dot-globe/` holds the DotGlobe library). Hover raises
  the land, click sends a ripple, drag spins it.
- **Product screens**: every app picture on the page is the redesigned Taskip app
  (app.taskip.net, December 2026) rebuilt in code, so it stays sharp and matches the real
  product. The animated ones are played by a short script (the `useScript(...)` call in
  each file):
  - Hero tabs: `_sections/hero/taspi/` (Taspi), `PlatformTour.tsx` (All in one Platform),
    `WorkflowScreen.tsx` (Workflow Automation)
  - Manage Business: `_sections/manage-business/screens/` (Create Service, project Inbox,
    and the Projects page for Close Projects)
  - Leads: `_sections/leads-pipeline/screens/` (Contacts, Deals board, contact page)
  - Doc & Sign (one screen per tab): `_sections/doc-sign-payment/screens/`
- **App pieces**: `_mockups/app/` holds the app itself: `ui.tsx` (colors, the icon rail and
  full menu, top bar, buttons, inputs), and one file per page (Dashboard, Deals, Project,
  Contacts, Service, Invoice, DocumentPage, WorkflowPage, Integrations, Mobile, Taspi).
  `Stills.tsx` gives the still pictures used in Built for Everyone (one screen per industry
  tab), Integrations, the download cards and the footer. Change a page there and every screen that uses it follows.
- `_mockups/kit.tsx`: scaling (`ScaleFrame`), the cursor, typing, and `clickOn(...)`, which
  aims the cursor at any element marked `data-t="..."`.

Animations only run while they are on screen, pause in background tabs, and visitors who
turn on "reduce motion" see the finished screens without movement.

To change wording, edit `app/(homepage)/_content/home.ts`.
To swap an image, replace the file in `public/images/home/` (or change its path in
`app/(homepage)/_content/assets.ts`).

### Page grid

The two vertical guide lines sit exactly 80px outside the content column on screens 1280px
and wider (32px on tablets and small laptops, 16px on phones). The values are `--gutter`
and `--edge` at the bottom of `app/globals.css`. Sections with wide two-column layouts
(navbar, Leads, Integrations, case study, languages, download cards, footer) switch to
their desktop layout at 1280px so nothing overlaps on 1024px screens.

## Differences from the main Taskip site

- Only the homepage is included. Links in the navbar and footer to other pages
  (features, pricing, case studies...) open the same page on https://taskip.net.
  This is the `redirects()` rule in `next.config.ts`; delete it to turn it off.
- Analytics, Google Tag Manager, live chat and affiliate tracking are not included.
- The promo bar works the same way: it shows the current Taskip offer based on the date.

## Putting it on GitHub

```bash
git init
git add .
git commit -m "Taskip homepage"
git branch -M main
git remote add origin https://github.com/<your-account>/<repo-name>.git
git push -u origin main
```
