# Claudia Popescu - Portfolio

Personal portfolio website built with React, TypeScript and Tailwind CSS. It presents my experience, skills and projects, with a case-study page for each project, EN/DE language switching, dark/light mode, a downloadable CV and a working contact form.

**Live site:** [claudiapopescu-portfolio.vercel.app](https://claudiapopescu-portfolio.vercel.app/)

## Features

- 📂 Project case studies: a page per project with overview, features, tech stack, challenges and lessons learned
- 👩‍💻 About, Experience and Skills sections, plus a hire call-to-action
- 📄 Downloadable CV (PDF)
- 🌓 Dark/Light mode (persisted across sessions)
- 🌐 English/German language switching (persisted across sessions)
- ♿ Accessible colour contrast (WCAG AA) and support for reduced motion
- 📱 Fully responsive, mobile-friendly navigation
- ✉️ Working contact form with real email delivery (EmailJS)
- ⚡️ Smooth scrolling between sections, back-to-top button and a custom 404 page
- 🔗 Open Graph and Twitter meta tags with a custom share image

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** - build tool
- **Tailwind CSS** - styling
- **React Router** - client-side routing
- **react-i18next** - internationalization
- **EmailJS** - contact form email delivery
- **Lucide React** / **react-icons** - icons
- **Plus Jakarta Sans** (Fontsource) - typography
- **Vercel** - hosting, with automatic deploys from GitHub

## Getting Started

```bash
# Clone the repository
git clone https://github.com/saftaclaudia/cp-portfolio.git
cd cp-portfolio

# Install dependencies
npm install

# Add environment variables (see .env.example)
cp .env.example .env

# Run the dev server
npm run dev
```

Other scripts: `npm run build` (type-check and production build), `npm run preview` and `npm run lint`.

## Project structure

```
public/               # CV (cv.pdf), share image (og-image.png), favicon
src/
├── assets/           # Profile photo and project images
├── components/       # Page sections and UI (Header, Hero, About, Experience, Skills, Projects, Contact, Footer, etc.)
├── context/          # React Context providers and hooks (theme, language)
├── data/             # Project data (projects.ts)
├── i18n/             # Translations (en.json, de.json) and i18next config
├── pages/            # Route-level pages (Home, ProjectDetailPage, ContactPage, NotFoundPage)
├── types/            # Shared TypeScript types
├── utils/            # Helpers (smooth scrolling)
├── App.tsx           # Root component, routing setup
└── main.tsx          # App entry point
```

## Contact

- Live site: [claudiapopescu-portfolio.vercel.app](https://claudiapopescu-portfolio.vercel.app/)
- GitHub: [@saftaclaudia](https://github.com/saftaclaudia)
- LinkedIn: [Claudia Popescu](https://www.linkedin.com/in/claudia-popescu-frontend-developer/)
