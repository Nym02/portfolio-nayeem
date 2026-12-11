# Nayeem M. Muzahid — Portfolio

A responsive personal portfolio showcasing professional experience, technical skills, and selected professional and personal projects. Built with Next.js App Router, React, and TypeScript, with content maintained in a single JSON file.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). On Windows, use `npm.cmd` in place of `npm` if PowerShell blocks npm scripts.

Other available commands:

```bash
npm run build  # Create a production build
npm start      # Serve the production build
npm run lint   # Run ESLint
```

Run `npm run build` before `npm start`.

## Editing content

Update `src/utils/data.json` to change the profile, navigation, skills, experience, projects, section headings, and contact details. Changes are included when the site is built or rebuilt.

Projects are grouped by their `type`, which must be `Professional` or `Personal`. Each project has a name, an array of technologies, a description, a type, a `url`, and a `repository`. The project link uses `url` when present and falls back to `repository`; leave both empty to hide the link. Set `profile.resume` to a URL to display the resume link.

## Project structure

- `src/app/page.tsx` — portfolio page and section rendering
- `src/app/layout.tsx` — root layout and metadata
- `src/app/globals.css` — responsive styles and light/dark themes
- `src/components/Icon.tsx` — shared SVG icons
- `src/utils/data.json` — portfolio content
- `public/referecene-file/portfolio.html` — original design reference

The site includes a keyboard-accessible theme toggle, skip link, and responsive layouts. It uses the reference design's CSS and system font stack.
