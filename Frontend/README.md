# Vecteron company website

React + Vite frontend, written in JavaScript/JSX with plain CSS.

- /about — About page (also shown at / while the homepage is pending).
- /services — Services page with domain navigation and service overview download.
- Shared header with About/Services dropdowns, responsive navigation, and shared footer.

Read [PROJECT_GUIDE.md](./PROJECT_GUIDE.md) before contributing. It covers setup, file structure, JSX conventions, shared components, styling, routing, assets, accessibility, and review checks.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Configure production hosting with an index.html fallback for application routes. Other company routes show a coming-soon screen until implemented. About imagery, the logo, and business content need approved replacements. The downloadable service overview is a draft text document.
