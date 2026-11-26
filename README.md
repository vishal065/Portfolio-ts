# Das Vishal portfolio

A React and TypeScript portfolio built with Vite, Tailwind CSS, and Framer Motion.

## Getting started

Use Node.js 20 or newer, then install the locked dependencies and start the development server:

```sh
npm ci
npm run dev
```

## Project checks

```sh
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`. Configure the hosting provider or CDN to serve the generated assets with compression.

## Configuration and security

Social and resume URLs can be overridden with the optional `VITE_LINKEDIN`, `VITE_RESUME`, `VITE_GITHUB`, `VITE_INSTA`, and `VITE_X` environment variables. Safe default links are used when these are unset.

The contact form uses EmailJS from the browser. Its service ID, template ID, and public key are client-visible by design and are not private credentials. Restrict the EmailJS account to the deployed site origin and configure provider-side abuse protections; never put private credentials in `VITE_*` variables.
