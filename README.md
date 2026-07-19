# TaskIT org

> You think it. We make it happen.

TaskIT org is a responsive, multi-page marketing site for a task delegation service. It presents the service workflow, supported task categories, pricing plans, blog resources, and contact forms using plain HTML, CSS, and JavaScript.

The project has no dependencies, package manager, build step, or framework.

## Features

- Responsive desktop and mobile layouts
- Sticky navigation with active-section highlighting
- Service, workflow, and pricing sections
- Hero and contact forms with toast notifications
- Accessible semantic markup and `aria-live` feedback
- Theme tokens defined with CSS custom properties
- Smooth scrolling using native browser APIs

## Project structure

```text
index.html  Page content and structure
style.css   Theme, components, and responsive layouts
main.js     Form feedback and navigation scroll-spy
```

## Run locally

You can open `index.html` directly in a browser. To use a local web server instead, run:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Page sections

The page includes:

1. A hero area with a quick task-submission form
2. A three-step explanation of how the service works
3. Service categories covering travel, research, administration, shopping, writing, and technical work
4. Starter, Pro, and Team pricing plans
5. A contact form and footer navigation

## JavaScript behavior

`main.js` provides two lightweight browser interactions:

- Form submissions are intercepted and display a toast for 3.5 seconds.
- An `IntersectionObserver` highlights the navigation link for the section currently in view.

The forms are currently front-end demonstrations. They do not submit data to a server or email provider. Connect them to a backend or form service before using the site in production.

## Customize

Brand colors, spacing, corner radius, and shadows are defined as custom properties in the `:root` block near the top of `style.css`.

To add a page section:

1. Add a `<section>` with a unique `id` in `index.html`.
2. Add a navigation link whose `href` points to that ID.

The scroll-spy automatically watches sections with IDs, so no JavaScript changes are required.

## Deployment

Upload `index.html`, `style.css`, and `main.js` to any static hosting provider, including GitHub Pages, Netlify, or Vercel. No build command or output directory is needed.

## AWS configuration

Set your AWS access key ID as an environment variable:

```bash
AWS_ACCESS_KEY_ID=your-access-key-id
```

Never add AWS access keys, secret access keys, or session tokens to this file or commit them to the repository. Store secrets in environment variables or an approved secrets manager.

## Contact

[hello@taskit.org](mailto:hello@taskit.org)

Copyright 2026 TaskIT org. All rights reserved.
