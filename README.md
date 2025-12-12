# Volio — Crypto Banking Landing (Next.js + Tailwind)

Volio is a small, responsive Next.js app demonstrating a landing page for a crypto banking product. The app includes a Hero section, interactive pricing plans, and an accessible FAQ.

---

## Features

- Landing layout with a Hero section and call-to-action.
- Interactive pricing plans with keyboard support (Enter / Space) and a default selected plan.
- FAQ accordion component with open/closed states and the first item open by default.
- Responsive header with a mobile sidebar menu.

## Tech Stack

- Next.js (App Router)
- React 19
- TypeScript
- Tailwind CSS
- lucide-react (icons)

## Getting Started

### Prerequisites

- Node.js (recommended LTS, e.g., 18+)
- npm

### Install & Run (PowerShell)

Open PowerShell in the project root and run:

```powershell
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Build for Production

```powershell
npm run build
npm start
```

Linting

```powershell
npm run lint
```

---

## Project Structure (important files)

- `app/`
  - `layout.tsx` — Root layout (loads fonts, global CSS, `Header` and `Footer`).
  - `page.tsx` — Home page (renders `HeroSection`).
  - `component/`
    - `Header.tsx` — Top navigation and mobile menu (client component).
    - `HeroSection.tsx` — Intro hero and `Features` component.
    - `Features.tsx` — Pricing cards; second plan is active by default.
    - `faq.tsx` — FAQ accordion; first item is open by default.
    - `Footer.tsx` — Footer content.
- `public/` — Static images (e.g., `/logo.png`, `/hero-img.png`).
- `package.json` — Scripts and dependencies.

---

## Components & Behaviour Details

### Features / Plans

- Implemented in `app/component/Features.tsx` using a `plans` array.
- Default selected plan: `const [activePlan, setActivePlan] = useState<number>(1);` (index 1 — second item).
- Accessibility: each plan is `role="button"` and reacts to `Enter` or `Space`.
- Visual note: the inner top section of the first plan currently uses `shadow-lg` via `idx === 0 ? "shadow-lg" : ""`.

### FAQ

- Implemented in `app/component/faq.tsx` as an array of questions/answers.
- Default open item: `const [activeIndex, setActiveIndex] = useState<number>(0);` (index 0 — first FAQ).
- Each question is a `button` element with `aria-expanded` and a content area that toggles between `hidden` and `block`.

### Header & Mobile Menu

- `Header.tsx` is a client component; it manages an `isOpen` boolean state to show/hide a mobile sidebar.

---

## Styling & Accessibility Notes

- Uses Tailwind CSS utilities across components.
- The app uses responsive utility classes; some manual line breaks are applied with `<br className="hidden sm:block"/>` to keep content tidy on small screens.
- Keyboard & assistive tech support:
  - Pricing cards: `Enter` and `Space` set the active plan via `onKeyDown`.
  - FAQ: uses semantic `button` and `aria-*` attributes; it supports keyboard toggling.

---

## Customization Tips

- Change default active/selected items:
  - Features (plans): edit `const [activePlan, setActivePlan] = useState<number>(1);` in `Features.tsx`.
  - FAQ: edit `const [activeIndex, setActiveIndex] = useState<number>(0);` in `faq.tsx`.
- Styling changes:
  - Modify classes in `openClasses`/`closedClasses` (FAQ) and `activeCard`/`inactiveCard` (Features).
  - To remove the `shadow-lg` only on the first plan, change the `idx === 0` condition in `Features.tsx`.

---

## Troubleshooting

- If images are missing, ensure they exist in `public/`.
- If Tailwind styles are not applied, make sure `globals.css` imports Tailwind and the server was restarted.
- Run `npm run build` for build-time TypeScript/Next.js errors.

---

## Contributing

- Fork and make small, focused changes. Include a short description and screenshots when updating UI.

---

## License

No license specified. Add a `LICENSE` file to declare a license.

---
