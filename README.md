# Nayeem M. Muzahid — Portfolio

A responsive personal portfolio showcasing professional experience, technical skills, and selected professional and personal projects. Built with Next.js App Router, React, TypeScript, and SCSS Modules, with content maintained in a single JSON file.

**Live site:** [nayeem.vercel.app](https://nayeem.vercel.app/)

## Technology stack

- **Next.js 16** with the App Router for page rendering and metadata
- **React 19 and TypeScript** for the portfolio components
- **Sass and SCSS Modules** for scoped component styles; global SCSS for shared styles and themes
- **ESLint** for code linting
- **Vercel** for hosting

Tailwind CSS is installed from the initial project setup, but the portfolio's current styles use SCSS.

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

```text
public/
  referecene-file/
    portfolio.html          Original design reference
  ...                       Static assets
src/
  app/
    favicon.ico             Site icon
    globals.scss            Base styles, layout, and themes
    layout.tsx              Root layout and metadata
    page.tsx                Page composition and theme control
  components/
    Header/                 Navigation and theme toggle
    Hero/                   Profile, social links, and highlights
    Skills/                 Technical expertise
    Experience/             Professional experience
    Projects/               Professional and personal projects
    Contact/                Contact links
    Icon.tsx                Shared SVG icons
  utils/
    data.json               Portfolio content
    types.ts                Types derived from the content
```

Each section directory contains a React component and its corresponding `.module.scss` file.

The site includes a keyboard-accessible theme toggle, skip link, and responsive layouts. It uses the reference design and system font stack. Keep the theme checkbox and page as siblings: the global theme selectors depend on that relationship.
