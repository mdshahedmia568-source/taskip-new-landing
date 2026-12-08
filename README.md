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
    _components/             Promo bar and the live site's dashboard / workflow mockups
    _mockups/                Shared pieces for the animated product screens
  _components/               Promo bar countdown parts
data/, lib/                  Menu data and site constants used by the navbar/footer
public/images/home/          Original images and icons exported from Figma
public/fonts/                Inter Tight and JetBrains Mono
```

### Animations

- **Hero logos**: `_sections/hero/ToolOrbit.tsx`. The logos glide along the arc, turn white
  after passing the Taskip tile, and loop. Clicking the tile gives a short speed burst.
  Speeds and timings are the constants at the top of the file.
- **Globe**: `_sections/languages/` (`dot-globe/` holds the DotGlobe library). Hover raises
  the land, click sends a ripple, drag spins it.
- **Product screens**: each one is the Figma screen rebuilt in code and played by a short
  script (the `useScript(...)` call in each file):
  - Hero Taspi tab: `_sections/hero/taspi/`
  - Manage Business: `_sections/manage-business/screens/CreateServiceScreen.tsx` and
    `ProjectMockup.tsx` (Shared / Close Projects)
  - Leads: `_sections/leads-pipeline/screens/`
  - Doc & Sign (one screen per tab): `_sections/doc-sign-payment/screens/`
- Shared pieces for the screens (scaling, cursor, typing, app menu): `_mockups/`.

Animations only run while they are on screen, pause in background tabs, and visitors who
turn on "reduce motion" see the finished screens without movement.

To change wording, edit `app/(homepage)/_content/home.ts`.
To swap an image, replace the file in `public/images/home/` (or change its path in
`app/(homepage)/_content/assets.ts`).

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
