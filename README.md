# Pankaj Choubisa — Portfolio

A four-page static portfolio built with HTML, CSS and JavaScript.

## Pages
- `index.html` — introduction, skills, experience and selected work
- `about.html` — professional background, tools and experience timeline
- `portfolio.html` — project gallery with category filters and screenshot previews
- `contact.html` — contact form powered by Web3Forms

## Run locally
Open `index.html` in a browser, or start a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing
- Confirm every project URL and screenshot is appropriate to show publicly.
- Confirm the resume PDF is current.
- Keep the Web3Forms access key in the contact form; it is designed for public form integration. Do not put private email-service API secrets in browser code.
- Test the contact form from the deployed website and confirm the verification email / inbox delivery.

## Deployment
This is a static HTML/CSS/JavaScript site. No package installation or build command is required. Deploy the repository root to Vercel.
