<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project Folder Structure

Follow this architectural directory structure for the application:

```text
web/
├── public/                         # Static files directly served by the web server
│   ├── favicon.ico
│   ├── fonts/                      # Custom self-hosted fonts
│   ├── images/                     # Static graphics, banners, static .png/.jpg
│   └── manifest.json               # PWA configuration
│
├── src/
│   ├── app/                        # 1. Routing & Server Entrypoints (Next.js App Router)
│   │   ├── (public)/               # Route Group: All public website pages (URLs stay `/`, `/blog`, `/privacy`, etc.)
│   │   │   ├── page.js             # Public Landing page (`/`)
│   │   │   ├── blog/page.js
│   │   │   ├── countries/[slug]/page.js
│   │   │   ├── profiles/[id]/page.js
│   │   │   └── ...                 # Other public marketing, browse, help & policy pages
│   │   ├── user/                   # User Panel routes (`/user/*` for authenticated members)
│   │   │   ├── layout.js           # User panel shell / guards
│   │   │   └── ...
│   │   ├── admin/                  # Admin Panel routes (`/admin/*` wrapped by AdminShell)
│   │   │   ├── layout.js           # Shared AdminShell layout
│   │   │   ├── page.js             # Admin dashboard (`/admin`)
│   │   │   └── [feature]/page.js   # Admin domain pages (members, reports, promo-codes, etc.)
│   │   ├── health/route.js         # Health check endpoint (`/health`)
│   │   ├── layout.js               # Root Layout (HTML/Body, Fonts, CookieConsentBanner)
│   │   └── globals.css             # Tailwind design tokens & theme variables
│   │
│   ├── components/                 # 2. User Interface Components
│   │   ├── icons/                  # ⭐ Custom SVG Icons (React Icon Components)
│   │   │   ├── index.js            # Barrel file for clean imports (`import { ShieldIcon } from '@/components/icons'`)
│   │   │   ├── Shield.jsx          # Custom Shield SVG (inherits className, fill, size)
│   │   │   ├── Logo.jsx            # Custom brand mark / SVG logo
│   │   │   ├── GoogleIcon.jsx      # Social / third-party auth icon
│   │   │   └── CheckCircle.jsx     # Custom status indicators
│   │   │
│   │   ├── common/                 # Generic, reusable UI primitives (cards, tables, buttons, inputs, modals, selects)
│   │   │   ├── Button.jsx          # Primary & secondary button variants
│   │   │   ├── Card.jsx            # Universal card wrapper
│   │   │   ├── Input.jsx           # Standard text input & field wrapper
│   │   │   ├── Modal.jsx           # Base dialog / popup wrapper
│   │   │   ├── Table.jsx           # TanStack React Table base component
│   │   │   ├── ReactSelect.jsx     # React Select wrapper (single & multi-select via props)
│   │   │   ├── Badge.jsx           # Universal status / pill badge
│   │   │   ├── Breadcrumb.jsx      # Breadcrumb navigation primitive
│   │   │   ├── ProfileCard.jsx     # Universal profile preview card
│   │   │   └── Loader.jsx          # Spinner / loading indicator
│   │   │
│   │   ├── layout/                 # Application frame & structural components
│   │   │   ├── PageWrapper.jsx     # Base page wrapper with uniform page background & flex structure
│   │   │   ├── SectionWrapper.jsx  # Standard section wrapper with consistent padding, margins & centered prop
│   │   │   ├── Navbar.jsx          # Top navigation bar
│   │   │   ├── Sidebar.jsx         # Dashboard sidebar
│   │   │   ├── Footer.jsx          # Footer with links and disclaimer
│   │   │   └── RouteGuard.jsx      # Auth & role-based route guard
│   │   │
│   │   ├── pages/                  # Page-specific components ONLY (grouped per page)
│   │   │   ├── home/               # Components used strictly on the Home page (HeroSection, HowItWorks, etc.)
│   │   │   ├── country/            # Components used strictly on the Country page (CountryHero, CountryFaq, etc.)
│   │   │   ├── auth/               # Components used strictly on Auth pages (LoginForm, RegisterForm, etc.)
│   │   │   └── [feature]/          # Components used strictly on specific feature pages
│   │   │
│   │   ├── modals/                 # Feature-specific dialogs & form modals
│   │   │   └── ConfirmModal.jsx
│   │   │
│   │   └── providers/              # React Context Providers
│   │       ├── AppProviders.jsx    # Consolidated root provider wrapper
│   │       ├── AuthProvider.jsx    # User session, JWT cookies, & RBAC state
│   │       └── ThemeProvider.jsx   # Dark/light mode
│   │
│   ├── services/                   # 3. Data Layer (API service modules per domain)
│   │   ├── authService.js          # Admin/user auth endpoints
│   │   └── [feature]Service.js     # Feature-specific API requests using `apiRequest`
│   │
│   ├── hooks/                      # 4. Custom Reusable Business Logic
│   │   ├── useDebouncedValue.js    # Central search input debouncer (`DEFAULT_SEARCH_DEBOUNCE_MS = 350`)
│   │   └── usePaginatedCountryOptions.js # Lazy `limit=10` infinite-scroll country dropdown hook
│   │
│   ├── utils/                      # 5. Pure Helper Functions (No UI, No React State)
│   │   ├── format.js               # Currency, numbers, and string formatting
│   │   ├── date.js                 # Date helpers (Day.js / date-fns)
│   │   └── validation.js           # Validation schemas (Zod / Yup)
│   │
│   ├── lib/                        # 6. Third-Party Library Wrappers & Singletons
│   │   ├── axios.js                # Base HTTP client setup
│   │   ├── socket.js               # WebSocket / Socket.IO singleton
│   │   └── analytics.js            # GA4, Mixpanel, or PostHog init
│   │
│   ├── config/                     # Settings of the app: the only place that reads process.env
│   │   ├── env.js                  # Values that differ per server (API URL, thirdweb client ID)
│   │   └── chain.js                # Public blockchain settings (chain, SIGNAL contract address)
│   │
│   ├── constants/                  # 7. Fixed Application Constants
│   │   ├── routes.js               # Path definitions (`/dashboard`, etc.)
│   │   └── config.js               # App metadata, default limits, pagination sizes
│   │
│   └── middleware.js (or proxy.js) # Edge routing middleware (Auth redirects, headers)
│
├── .env.example                    # Template for required environment variables
├── .gitignore                      # Git ignored files & directories
├── next.config.mjs                 # Next.js bundler & deployment settings
├── package.json                    # Project dependencies & npm scripts
├── jsconfig.json                   # JavaScript compiler rules & path aliases (`@/*`)
└── tailwind.config.mjs             # Tailwind CSS design system rules
```

## Styling & Theme Guidelines

- **Tailwind CSS:** The project uses Tailwind CSS for all UI styling.
- **Centralized Global Styling:** All styles, custom theme configurations, and base utilities must be centrally configured once in the global stylesheet (`src/app/globals.css`). Avoid scattered, redundant, or arbitrary custom CSS rules across individual components.
- **Color System & Semantic Tokens:**
  - All colors are strictly defined in `src/app/globals.css` via CSS custom variables and mapped via `@theme inline`.
  - Color tokens follow **camelCase** for semantic token names while retaining Tailwind's standard utility prefixes (`bg-`, `text-`, `border-`, etc.).
  - **Strict Palette Rule:** Only the approved palette colors below may be used — do not add or hardcode arbitrary colors:

| Category | Token Name | Hex Value | Primary Tailwind Utility | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Background** | `bgPrimary` | `#FFFAF4` | `bg-bgPrimary` | Primary background canvas |
| **Background** | `bgSecondary` | `#FFFFFF` | `bg-bgSecondary` | Secondary background / cards |
| **Background** | `bgPink` | `#F6E7E8` | `bg-bgPink` | Pink tinted background surface |
| **Background** | `backdrop` | `#2C181073` | `bg-backdrop` | Modal / drawer backdrop overlay |
| **Text** | `textPrimary` | `#2C1810` | `text-textPrimary` | Primary headings and body text |
| **Text** | `textSecondary` | `#5C4A42` | `text-textSecondary` | Secondary / subtext |
| **Text** | `textPlaceholder` | `#757575` | `placeholder-textPlaceholder` / `text-textPlaceholder` | Input placeholder text |
| **Text** | `textYellow` | `#8A6516` | `text-textYellow` | Yellow accent text |
| **Border** | `borderPrimary` | `#EADFD6` | `border-borderPrimary` | Primary border / divider |
| **Border** | `borderInput` | `#9A8C84` | `border-borderInput` | Input field borders |
| **Action** | `actionPrimary` | `#7A1F2B` | `bg-actionPrimary` / `text-actionPrimary` | Primary button / link color |
| **Badge** | `badgeVerify` | `#1F6F66` | `bg-badgeVerify` / `text-badgeVerify` | Verified status badge |
| **Badge** | `badgeYellow` | `#D9B65C` | `bg-badgeYellow` / `text-badgeYellow` | Yellow badge |
| **Status** | `danger` | `#C62828` | `bg-danger` / `text-danger` / `border-danger` | Danger / error state |

  - All components must consume these centralized semantic utility classes rather than hardcoding arbitrary HEX or raw Tailwind color shades.

- **Typography & Fonts:**
  - **Primary Font:** `Playfair Display` (serif) — used for brand headings, titles (`h1`-`h6`), and prominent display typography. Available via `font-fontPrimary` or `font-playfair`.
  - **Secondary Font:** `DM Sans` (sans-serif) — used for body copy, UI components, forms, navigation, and paragraphs. Available via `font-fontSecondary` or `font-dmSans`.
  - Fonts are loaded via `next/font/google` in `src/app/layout.tsx` and mapped via `@theme inline` in `src/app/globals.css`.
  - Default `body` uses the secondary font (`DM Sans`) for readability, while headings (`h1`–`h6`) default to the primary font (`Playfair Display`).
- **Font Size Scale & Custom Text Tokens (No Arbitrary `text-[...]` Classes):**
  - **Never** hardcode arbitrary text size classes like `text-[26px]` or `text-[72px]` inside components.
  - Whenever a font size matches a standard Tailwind text scale class, always use the built-in utility class:
    - `text-xs` (`12px` / `0.75rem`, `--text-xs`)
    - `text-sm` (`14px` / `0.875rem`, `--text-sm`)
    - `text-base` (`16px` / `1rem`, `--text-base`)
    - `text-lg` (`18px` / `1.125rem`, `--text-lg`)
    - `text-xl` (`20px` / `1.25rem`, `--text-xl`)
    - `text-2xl` (`24px` / `1.5rem`, `--text-2xl`)
    - `text-3xl` (`30px` / `1.875rem`, `--text-3xl`)
    - `text-4xl` (`36px` / `2.25rem`, `--text-4xl`)
    - `text-5xl` (`48px` / `3rem`, `--text-5xl`)
    - `text-6xl` (`60px` / `3.75rem`, `--text-6xl`)
    - `text-7xl` (`72px` / `4.5rem`, `--text-7xl`)
    - `text-8xl` (`96px` / `6rem`, `--text-8xl`)
    - `text-9xl` (`128px` / `8rem`, `--text-9xl`)
  - If a design requires a font size outside this standard scale (for example `29px`, `35px`, `78px`, `87px`), define it centrally inside `src/app/globals.css` under `@theme` (or `@theme inline`):
    ```css
    @theme {
      --text-35: 35px;
    }
    ```
    and use it in components via the generated utility class (e.g., `className="text-35"`).

## Component Architecture & Development Standards

- **File & Line Count Limits & Reporting Protocol:**
  - No component or code file should exceed **300 to 700 lines**. Keep files focused, modular, and compact.
  - **Exceeded Limit Reporting:** If any file exceeds or approaches this line limit, the agent must proactively inform the user:
    1. Which file exceeded the limit.
    2. Why it exceeded the limit.
    3. Discuss together whether the code can be shortened or split into more components before making any changes.
- **Component Creation Protocol (Ask First):**
  - If there is a possibility or plan to create a new component, **always ask the user first** before creating it.
- **Icon Creation Protocol (User-Provided Only):**
  - **Never invent or generate custom icons on your own.** Always ask the user to provide the SVG/icon code.
  - Only create an icon component when the user explicitly provides the SVG code or asks to create one.
  - Turn user-provided SVGs into properly formatted React icon components in `src/components/icons/`.
- **Strict Modularization & Zero Hardcoding:**
  - Build everything through components — **nothing should be hardcoded**.
  - Pages (even a single home/landing page) must be decomposed into dedicated section components.
  - Each section component must further be broken down into smaller subcomponents, atomic UI primitives, and clean interfaces.
- **Layout Wrappers Standard:**
  - `PageWrapper`: Wraps every top-level page, providing uniform page background (`bg-bgPrimary`), min-height screen, and base flex structure.
  - `SectionWrapper`: Standard wrapper for all page sub-sections providing consistent horizontal padding (`px-6 sm:px-8 lg:px-12`) and responsive vertical padding (`py-16 sm:py-20`). Includes a `centered` boolean prop to automatically center forms and small containers (ideal for Auth and compact utility pages).
- **Consistent Modal & Layout Sizes (No Content-Driven Resizing):**
  - Modals, panels, cards and tabbed layouts must keep **one fixed size** whatever they show. Switching tabs (e.g. Overview / Discussion / Related Votes), switching to another item, or receiving more API data must never make the modal or its cards grow, shrink or jump.
  - Give variable-content areas (tab panels, descriptions, lists, comments, long text) a fixed or max height and let the content **scroll inside** that area (`overflow-y-auto` with the `no-scrollbar` utility), or clamp it (`line-clamp-*`, with the full text in `title`). Never let a long API response push the modal past the screen or break the layout.
  - Modals open below the site header and stay within the viewport on every screen size; the modal itself never shows a scrollbar.
  - Every modal's heading row (title, icon and the × close button) stays fixed at the top; only the body below it scrolls (a `min-h-0 overflow-y-auto no-scrollbar` body inside an `overflow-hidden`, `max-h-full` flex-column dialog). Never let the × or the title scroll out of view.
  - Apply the same rule on mobile: the mobile layout keeps the same fixed-size areas as desktop.
- **`common/` vs `pages/` Directory Separation:**
  - `src/components/common/`: Standard directory used instead of `ui/`. All reusable, generic UI primitives live here — `Button.jsx`, `Card.jsx`, `Table.jsx`, `Modal.jsx`, `Input.jsx`, `ReactSelect.jsx`, `Badge.jsx`, `Loader.jsx`, etc.
  - `src/components/pages/`: Contains strictly page-specific components grouped by page (e.g., `pages/home/` contains only sections and subcomponents exclusive to the Home page). Generic cards, tables, or inputs must never be defined inside `pages/`.
- **Standard UI Libraries:**
  - **Dropdowns / Select:** Use `react-select` for all dropdowns (handling both single-select and multi-select flexibly via props).
  - **Data Tables:** Use TanStack Table (`@tanstack/react-table`) for all tabular data displays.

<!-- ## Git & Workflow Guidelines

- **Parent Branch & Feature Sub-Branch Workflow:**
  - Always create a feature-scoped sub-branch (e.g., `feat/<feature-name>`) from the active parent branch (such as `dev`, `feat/website`, or `feat/admin-panel`).
  - Do all work, commits, and pushes on the feature sub-branch, then merge it back into its parent branch with `--no-ff`, and create the next feature sub-branch fresh from that parent branch.
  - **Protected `main` Branch:** Never use `main` as a parent branch, and never commit or push directly to `main`.
  - **Ask Parent Branch If Unspecified:** If the parent branch is not already known or stated in the conversation, always ask the user which parent branch to use before creating a new sub-branch.
- **Strict Scope & Explicit Permission:** Never perform any task, refactor, file creation, or action that is not explicitly covered by `AGENTS.md` or directly requested by the user. If an action or repeated task is not covered in `AGENTS.md`, always ask the user for permission first—every single time.
- **Always Ask Before Committing:** Never execute `git commit` automatically. Propose the commit message and changes, and wait for explicit confirmation from the user before making any commit.
- **Always Use `--no-ff` on Branch Merges:** When merging two branches, always pass `--no-ff` (e.g., `git merge --no-ff <branch>`) so an explicit merge commit is preserved, unless the user explicitly asks to allow a fast-forward or use another merge strategy. -->

## Pre-Commit & CI/CD Verification

- **Mandatory Quality Checks Before Proposing a Commit:** Always run and pass all frontend CI checks from `web/` (matching `.github/workflows/deploy.yaml`) before proposing any commit or merge:
  1. `npm --prefix web run lint` — must pass with **0 errors** (and fix unused-variable warnings; never call `setState` synchronously inside `useEffect` — prefer derived state, `useSyncExternalStore`, or keyed inner components).
  2. `npm --prefix web run build` — Next.js production build must succeed.
- **Deployment Script / Compose Checks (when touching `scripts/` or `compose*.yaml`):** Run `bash -n scripts/deploy.sh`, `bash scripts/tests/deploy.test.sh`, and `docker compose -f compose.prod.yaml config --quiet`.

## API Call & Request Hygiene

- **Centralized API Client & Services:** All backend requests must go through `apiRequest` in `src/lib/apiClient.js` via domain service files in `src/services/*Service.js`, using the OpenAPI/Swagger spec (`https://api.sukhmilan.com/api-docs-json`) as the source of truth. Never leave static mock JSON fallbacks on integrated pages.
- **No Duplicate or Recurring Automatic API Calls:** One API attached to one action or screen mount must execute **exactly one call per action** — never trigger duplicate or recurring calls (e.g., firing twice or thrice due to unstable `useEffect` dependencies, redundant re-fetches, or unrequested polling). Keep `useEffect` dependency arrays minimal and stable, and disable buttons/controls while a request is in flight.
- **Server-Side Search, Filters, Sort, Pagination & Limits:** Always apply search, filters, sorting, pagination (`page`), and page limits (`limit`) via API query parameters rather than filtering/sorting/paginating only in client memory (whenever the backend endpoint supports those parameters).
- **Paginated Dropdowns (`limit=10` + Infinite Scroll):** Dropdowns backed by paginated APIs (such as `ReactSelect` country selectors) must never fetch oversized pages (e.g., `limit=250` or `limit=100`). Always use `limit=10`, load page 1 lazily on `onMenuOpen` (keeping page mount to 1 API call), and fetch subsequent pages on `onMenuScrollToBottom` (reusing `src/hooks/usePaginatedCountryOptions.js` for countries).
- **Centralized Custom Hooks & Debounce (`src/hooks/`):** All reusable custom React hooks belong in `src/hooks/` (never in `src/lib/`). Always use `useDebouncedValue` (with `DEFAULT_SEARCH_DEBOUNCE_MS` in `src/hooks/useDebouncedValue.js`) for search input debouncing rather than inline `setTimeout` blocks so timing is controlled from a single place.
- **Additive Changes Only — Never Modify Admin Code When Integrating User/Public APIs:** When integrating user-panel or public features in shared files (such as `src/services/*Service.js`, or shared hooks), add new methods additively and **never modify, rename, break, or remove existing Admin Panel service functions, signatures, or behaviors**.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
