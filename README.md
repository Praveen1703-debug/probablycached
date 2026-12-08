# ProbablyCached — studio website

React + Vite + Tailwind CSS v4 + Lucide, with a Netlify serverless enquiry function.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Before you launch
Edit `src/config/site.js` to update the founder name, public profile links, and contact details before launch. The WhatsApp number should contain digits only, including the country code.
GitHub and LinkedIn links stay hidden while empty.
To show the founder photo, replace `public/founder.jpg` and keep `founderPhoto` set to `/founder.jpg` in `src/config/site.js`.

Confirm the production domain, then replace `https://example.com/` in `public/sitemap.xml`, the Sitemap line in `public/robots.txt`, and add the confirmed absolute canonical URL and absolute social preview URLs in `index.html`.

## Edit content
- `src/data/pricing.js` — example prices and deliverables
- `src/data/projects.js` — selected GitHub projects, descriptions, and repository links
- `public/project-covers/election-dashboard.jpeg` — Election Education Platform screenshot from its GitHub repository
- `src/data/services.js`, `src/data/faqs.js`
- Colors and fonts: `src/index.css` (`@theme` block)

## Contact form
The primary form sends validated enquiries through `/.netlify/functions/enquiry`. It uses a honeypot field and a short IP-based rate limit.

For Netlify:
1. Create a Resend account and verify a sending domain.
2. Copy `.env.example` to `.env` locally or enter the variables in Netlify Environment Variables.
3. Set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, and `ENQUIRY_FROM_EMAIL`.
4. Deploy with the included `netlify.toml`.

The form also retains direct email-draft and WhatsApp fallbacks. It will show an error and not claim success if server delivery is unavailable.

## Deployment
Deploy the project to Netlify:
```bash
npm install
npm run build
```
Connect the repository in Netlify, use `npm run build` as the build command, `dist` as the publish directory, and keep `netlify/functions` enabled.

After deployment, configure the custom domain in Netlify, enable HTTPS, submit `sitemap.xml` in Google Search Console, and verify links and metadata using the production URL.

## Editable business information
The project process, payment, onboarding, maintenance, privacy, terms, and cancellation text is in `src/sections/BusinessInformation.jsx`. Confirm these terms and the final refund, ownership, support, and payment conditions before accepting paid work.
