# Khushi Gupta — Portfolio

A premium, dark-themed developer portfolio built with React + Vite.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Editing content

Almost everything you'll want to change lives in one place: **`src/data.js`**
— your name, role, tagline, email, social links, skills, projects, education,
and certifications. Edit that file and the whole site updates.

## Adding your resume

Drop a `resume.pdf` into the `public/` folder. The "Download Resume" button
in `src/data.js` (`resumeUrl: '/resume.pdf'`) already points at it.

## Wiring up the contact form

The contact form (`src/components/Contact.jsx`) validates input and shows a
success state, but doesn't send anything anywhere yet. To make it functional,
swap the `handleSubmit` function for a real request to a service like
[Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com), or
your own backend endpoint.

## Building for production

```bash
npm run build
```

This outputs a static `dist/` folder you can deploy anywhere.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite — no config needed. Click Deploy.

## Project structure

```text
src/
 ├── components/
 │   ├── Navbar.jsx
 │   ├── Hero.jsx
 │   ├── About.jsx
 │   ├── Skills.jsx
 │   ├── Projects.jsx
 │   ├── Education.jsx
 │   ├── Certifications.jsx
 │   ├── CodingProfiles.jsx
 │   ├── Contact.jsx
 │   └── Footer.jsx
 ├── hooks/
 │   └── useReveal.js      # scroll-reveal animation hook
 ├── data.js                # all editable content
 ├── App.jsx
 ├── main.jsx
 └── index.css
```
