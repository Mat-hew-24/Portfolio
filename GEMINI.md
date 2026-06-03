# Project Context: Portfolio

This project is a personal portfolio website built for "Mathew", showcasing projects, experience, education, and skills. It features a modern tech stack with a focus on performance and a "retro" aesthetic.

## Tech Stack
- **Framework:** [Vue 3](https://vuejs.org/) (Vapor/Beta) using `<script setup>` syntax.
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (using `@tailwindcss/vite` plugin).
- **State Management:** [Pinia](https://pinia.vuejs.org/)
- **Animations:** [GSAP](https://gsap.com/)
- **Smooth Scrolling:** [Lenis](https://lenis.darkroom.engineering/)
- **State/Head Management:** [@vueuse/head](https://head.vuejs.org/)
- **Contact Form:** [EmailJS](https://www.emailjs.com/)

## Architecture
- **Single Page Application (SPA):** The entire site is rendered via `src/App.vue`, which primarily loads the `src/components/Portfolio.vue` component.
- **Components:**
  - `HeroCoffee.vue`: Likely a complex or interactive hero element (possibly 3D or GSAP animated).
  - `Portfolio.vue`: The main content container with sections for Home, Projects, Skills, About, and Contact.
- **Styling:** Global styles are in `src/assets/main.css` and `src/assets/base.css`. Tailwind is used for utility-first styling.
- **Entry Point:** `src/main.js` initializes the Vue app and sets up Lenis for smooth scrolling.

## Key Commands
- `npm run dev`: Start the Vite development server.
- `npm run build`: Compile and minify for production.
- `npm run preview`: Preview the production build locally.
- `npm run test:unit`: Run unit tests using [Vitest](https://vitest.dev/).
- `npm run test:e2e`: Run end-to-end tests using [Nightwatch](https://nightwatchjs.org/).
- `npm run lint`: Run both Oxlint and ESLint for code quality.
- `npm run format`: Format source files using `oxfmt`.

## Development Conventions
- **Naming:** Follow standard Vue.js component naming conventions (PascalCase for components).
- **Imports:** Use the `@` alias to refer to the `src` directory (e.g., `import X from '@/components/X.vue'`).
- **Styling:** Prefer Tailwind CSS utility classes. Custom retro styles are likely defined in `base.css` or `main.css`.
- **Linting/Formatting:** The project uses `oxlint` and `oxfmt` for high-performance linting and formatting. Ensure these pass before committing.
- **Email Integration:** EmailJS configuration requires environment variables (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`).

## Project Structure
- `src/assets/`: CSS files, images (`photo.jpeg`), and SVGs.
- `src/components/`: Vue components.
- `src/stores/`: Pinia store definitions.
- `tests/e2e/`: Nightwatch end-to-end test scripts.
- `src/**/__tests__/`: Vitest unit tests.
