# Portfolio Redesign — Light Premium

This redesign replaces the homepage while retaining the original static HTML/CSS/JavaScript project structure and existing image assets.

## What changed
- Rebuilt `index.html` as a responsive, light-premium one-page portfolio.
- Added `css/style.css` for the new visual system and responsive layouts.
- Added `js/style.js` for the mobile menu, project screenshot preview dialog, reveal animation, and current year.
- Reused project screenshots, resume PDF, favicon, and profile avatar from the supplied repository.
- Removed the old template's unrelated filmmaker/photographer text, placeholder social links, skill percentage bars, and unused homepage content.

## Run locally
Open `index.html` in a browser, or use a local static server from this folder, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing
1. Confirm the external project URLs are the correct public destinations for the work you contributed to.
2. Confirm your exact contribution/role for every project card. Project titles and screenshots were taken from the existing source; this redesign does not assume ownership or authorship.
3. Replace `image/avtaar.jpg` with a professional real profile photo if you prefer one. It is currently the illustrated avatar already present in the repository.
4. Confirm the displayed email and phone number are still the contact details you want public.
5. Review the résumé PDF and dates before deploying. The Infosys end date is shown as April 2026 based on the user's previously provided relieving-date information.

## Deploy
Commit the updated files to your `redesign/light-premium` branch and check the Vercel preview deployment before merging to `main`. The project remains static HTML/CSS/JS; no build command or dependency installation is required.


## Latest requested updates
- Home page includes the Tools of My Trade skills panel and the Built through real experience career snapshot.
- Portfolio page includes five additional live website links: DIYversify, IGXO Cosmetics, Bella Dona, Twila True Fine Jewelry, and GONA USA.
