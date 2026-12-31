# Vecteron website — project guide

## Scope and stack

We are building the company website collaboratively. The About and Services pages are implemented from the supplied screenshots as responsive pages. It includes the hero, mission and vision, leadership, process timeline, careers section, FAQs, shared header, About mega menu, and shared footer.

Use **JavaScript and JSX**, not TypeScript or TSX. The existing stack is React, React DOM, Vite, native CSS, and ESLint. There is no CSS framework, routing library, component library, backend, or CMS. Do not introduce another framework or styling system for an individual page. Dependencies are resolved in package-lock.json; use npm and commit the lockfile when intentionally updating dependencies.

## Getting started

Use a Node.js version supported by the installed Vite version (Node 22.12+ is a suitable baseline).

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

`dev` starts the development server; `build` produces dist; `preview` serves that build locally. Do not edit or commit generated dist or node_modules files. Read the URL printed by Vite rather than assuming a port is available.

## File map and ownership

- src/main.jsx: React root and global CSS import.
- src/App.jsx: shared page shell. Mount header and footer here once.
- src/pages/AboutPage.jsx: About content and section composition.
- src/pages/ServicesPage.jsx and ServicesPage.css: Services sections and scoped styles.
- src/data/services.js: Services cards, domains, and dropdown content.
- src/components/ServiceCard.jsx: reusable service capability card.
- src/components/SiteHeader.jsx: desktop/mobile navigation and About/Services dropdowns.
- src/components/SiteFooter.jsx: shared footer navigation.
- src/components/Brand.jsx: temporary SVG brand treatment, replace with approved logo.
- src/components/SectionHeading.jsx: reusable eyebrow/title/description.
- src/components/Icon.jsx: small decorative SVG icons, no icon dependency.
- src/data/about.js: leadership, process steps, FAQs, and image URL helper.
- src/index.css: reset, typography, color tokens, common container/button utilities.
- src/App.css: component and About layouts with responsive overrides.

Add future pages under src/pages using PascalCase filenames ending in .jsx. Shared React components also use .jsx; data and utilities use .js. Prefer named data exports and default component exports. Use function components and hooks, stable keys, semantic HTML, and props for reusable content. Keep page-specific content out of shared layout components. Do not copy the header/footer into each page.

Example:

```jsx
import SectionHeading from '../components/SectionHeading.jsx'

export default function ServicesPage() {
  return <section className="services-section container">
    <SectionHeading eyebrow="WHAT WE DO" title="Our Services">
      Practical technology for ambitious teams.
    </SectionHeading>
  </section>
}
```

## Design conventions

Use the CSS variables in src/index.css: --navy, --green, --muted, --surface, and --border. The design uses navy headings, emerald accents, a pale background, white cards, rounded image corners, and spacious sections. Manrope is used for headings and DM Sans for body copy, loaded from Google Fonts with sans-serif fallbacks. Fonts and current photos require internet access.

Reuse .container, .button, .eyebrow, and SectionHeading. Scope new page styles using meaningful page/component class names; avoid broad element rules that alter other pages. Use CSS grid/flexbox and responsive sizing, not fixed page widths. Existing breakpoints are 1100, 800, 700, and 600 pixels. Check narrow 320px screens and wide desktop screens. Respect prefers-reduced-motion. Icons are decorative; interactive icon-only buttons require accessible labels.

## Navigation and interaction contract

App selects About at /about and Services at /services using pathname-based rendering and normal browser links. The root remains an About preview until the homepage is contributed. Unknown routes show a coming-soon screen. Preserve the shared shell and configure the deployment host for an index.html fallback.

The About menu uses a button with aria-expanded and supports pointer activation, outside dismissal, and Escape. Mobile has a separate navigation disclosure. About targets are #our-story, #mission-vision, #leadership, and #careers; process and FAQs use #our-process and #faqs. Preserve these IDs. Shared About anchors include /about; service anchors include /services. The activePage header prop controls aria-current.

Other header/footer links and the quote/career CTAs reserve future company routes (including /contact, /careers, /solutions, /industries, /portfolio, /resources, /privacy, /terms, /cookies, and /sitemap). Those pages are not implemented in this contribution. Do not interpret Vite's HTML fallback as working routing. The reference's profile download is temporarily an Explore our story link because no company profile PDF was supplied. Add a real download only when the approved file exists.

FAQs use native details/summary, support keyboard activation, and allow multiple open answers. Preserve visible focus styles and the skip-to-content link. Use one h1 per page, logical heading levels, descriptive image alt text, and real links for navigation.

## Content and asset handoff

Leadership names, bios, business copy, and FAQs are sample content adapted from a low-resolution reference, not verified company facts. Obtain approved copy before release, especially service/security claims. Images are remote Unsplash placeholders and do not identify the named executives. Replace them with approved company portraits, process artwork, and office imagery. Replace the temporary vector logo with the official brand asset. The hero uses a CSS technology grid instead of an unavailable source illustration.

Store approved imported assets in src/assets or static files in public (for example public/company-profile.pdf). Optimize photos and supply useful alt text. Keep image dimensions/aspect ratios stable and lazy-load below-the-fold images. If local image paths replace remote IDs, update the data model and image renderer together. Do not put API keys, credentials, or private company data in frontend code or VITE_ variables; those values are visible in browser bundles.

## Team workflow and review

Work on a feature branch and keep changes scoped to your page. Coordinate shared header, footer, tokens, routes, and dependencies before changing them. Pull current changes before integrating work. Avoid rewriting another contributor's files. Explain the final behavior, relevant checks, and remaining content dependencies in the PR.

Before handing off:

1. Run npm run lint and npm run build.
2. Check desktop and mobile layouts for overflow and readable content.
3. Check the About and Services dropdowns, mobile navigation, Escape, outside clicks, section anchors, and FAQ keyboard behavior.
4. Check all approved assets load and replace sample content before production.
5. Once routing is integrated, verify every header/footer/CTA destination and directly refresh nested URLs.

There is currently no automated browser test suite. Build and lint checks do not replace browser interaction and visual review. Document any checks you could not run. Update this guide whenever the team changes the stack, architecture, or conventions.

## Services page and route integration

The Services page is implemented at /services in src/pages/ServicesPage.jsx with scoped styles in ServicesPage.css. ServiceCard is a shared presentational component. src/data/services.js owns service navigation, domain anchors, and card content. The four navigation groups follow the supplied Strategy & Design, Development, Infrastructure, and Next Gen reference. Additional advisory/design/development sections provide real targets for every menu and sidebar entry.

App now selects /about and /services by pathname, using normal browser links and full navigation without a router dependency. The root remains an About preview until the homepage is contributed. Trailing slashes are normalized; unknown paths display a coming-soon page instead of incorrectly showing About. Configure the production host to serve index.html for application paths; verify direct refresh on /about and /services. Titles and meta descriptions update per page. For more complex route requirements, agree on a routing library with the team.

The shared header accepts activePage, separates each page link from its dropdown toggle, and permits only one dropdown at a time. About anchors now include /about; Services anchors include /services. Service links in the footer point to implemented sections. Dropdowns support Escape with focus restoration, outside clicks, and dismissal when focus leaves the header. Mobile toggles close any open dropdown.

The service hero and AI dashboard are local CSS/SVG illustrations, requiring no external images or image-generation tools. They approximate the supplied reference artwork. The service guide button downloads public/vecteron-service-guide.txt, an actual draft text overview, not an approved branded PDF. Replace this with the approved guide when available. Contact and portfolio destinations remain future pages and currently show the route fallback. Do not invent contact details or a working booking workflow.

The managed operations panel deliberately avoids unverified client counts, guaranteed uptime, response-time promises, and certification claims from the reference. Service descriptions still require company review before launch. The shared footer remains consistent between pages. Maintain JSX/JavaScript and existing CSS conventions.

