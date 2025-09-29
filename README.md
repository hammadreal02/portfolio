# Portfolio (Next.js + Tailwind)

A personal developer portfolio built with Next.js, Tailwind CSS and Framer Motion. It showcases an animated hero, projects, skills, and a contact form that uses EmailJS to send messages from the client.

This README explains the project's features, how to run it locally, environment variables (EmailJS), and tips for customization and deployment.

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables (EmailJS)](#environment-variables-emailjs)
- [Development & Build](#development--build)
- [Deployment](#deployment)
- [Customizing content and assets](#customizing-content-and-assets)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)


## Features

- Hero section with animated greeting and a typewriter-style rotating role title (e.g. "Frontend Developer", "AI Agent Developer", "Python Developer").
- Projects section with screenshots and links to live demos / repos.
- Skills section with circular SVG badges showing proficiency percentage and animated progress arcs.
- About and Contact sections.
- Contact form sends email via EmailJS (client-side). See configuration below.
- Accessible, responsive layout using Tailwind CSS and Framer Motion for gentle animations.


## Tech stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Framer Motion (animations)
- react-icons
- EmailJS (client-side email sending)


## Getting started

1. Clone the repo

```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies

```bash
npm install
# or
pnpm install
```

3. Create a `.env.local` file in the project root and add the EmailJS variables (see next section).

4. Run the dev server

```bash
npm run dev
# or
pnpm dev
```

Open http://localhost:3000 in your browser.


## Environment variables (EmailJS)

This project uses EmailJS for the contact form. You must provide the public keys as client environment variables. Create `.env.local` (not committed) with:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Notes:
- Use the public keys provided by EmailJS. The variables are prefixed with `NEXT_PUBLIC_` so they are available in the browser (required by EmailJS client usage).
- After updating `.env.local` restart the dev server.


## Development & Build

- Run development server:

```bash
npm run dev
```

- Build for production:

```bash
npm run build
```

- Preview production build locally:

```bash
npm run start
```


## Deployment

This project is ready for deployment to Vercel (recommended) or any hosting that supports Next.js.

Vercel steps:

1. Connect the GitHub repo in Vercel.
2. Add the same environment variables (NEXT_PUBLIC_EMAILJS_*) in the Vercel project settings.
3. Deploy.


## Customizing content and assets

- Text content is under `src/app` and `src/components` (Hero, About, Projects, Skills, Contact). Edit components to change wording or layout.
- Project images live in `public/` — replace images or add new ones and update `src/components/Projects.tsx` accordingly.
- Tailwind styles are configured in `tailwind.config.ts` and global CSS in `src/app/globals.css`.


## Troubleshooting

- Contact form not sending:
  - Ensure `.env.local` contains the correct `NEXT_PUBLIC_EMAILJS_*` values and restart the dev server.
  - Verify the EmailJS service/template IDs and public key in your EmailJS dashboard.
  - Check the browser console for errors — the Contact component logs warnings/errors for failed sends.
  - If you prefer not to expose EmailJS parameters in the client, move sending to a serverless function and call EmailJS from the server side.

- SVG progress not visible after reload:
  - The skills progress uses Framer Motion for animation; the code is set to show filled arcs on reload. If you still see issues, clear cache or ensure scripts are running on the client.


## Contributing

Feel free to open issues or pull requests. For larger changes, please open an issue first to discuss the design and scope.


## License

This repository does not include a license file. Add `LICENSE` if you want to share it under a specific license.

---

If you want, I can:

- Add a short setup guide for EmailJS with screenshots.
- Add a small `README` section that documents the main components and where to edit content.
- Create a `CONTRIBUTING.md` or `ISSUE_TEMPLATE.md`.

Tell me which you'd like and I'll add it.
