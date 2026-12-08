# Noble Rank Digital Service LLC — Book Website (Amazon Optimization)

Four-page static site, no build step, no dependencies beyond Google Fonts.

## Files
- `index.html` — Home: hero, what we do, how we work, client reviews, CTA
- `services.html` — Services: listing audit, keywords & categories, description & A+ Content, Basic/Standard/Premium packages (no prices, by design), FAQ
- `about.html` — About: the Director, studio principles, facts
- `contact.html` — Contact: full studio details + enquiry form
- `styles.css` — shared stylesheet (one palette, one type system, responsive)
- `script.js` — mobile nav, FAQ accordion, reveal-on-scroll, form validation

## Launch on GitHub
1. Create a repository and upload all files in this folder (keep them at the repo root).
2. For GitHub Pages: Settings → Pages → deploy from the main branch, root folder.
3. For Netlify/Vercel instead: import the same repo; no build command, publish directory = root.
   The contact form already carries `data-netlify="true"`, so on Netlify it collects
   submissions with no backend. On GitHub Pages, point the form to a form handler
   (e.g. FormSubmit) or rely on the direct email/phone/WhatsApp details on the page.

## Notes
- Prices are intentionally absent from the packages (studio rule: quoted on request).
- Reviews on the home page are carried verbatim from the studio's existing site.
- Images are hotlinked from Unsplash (stable CDN URLs), the same approach as the current site.
