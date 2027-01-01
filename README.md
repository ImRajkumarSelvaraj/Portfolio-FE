# Rajkumar Selvaraj · Portfolio V2

React, TypeScript, Vite, locally bundled Tailwind CSS and fonts. The hash routes preserve the original project links. The profile, résumé and case studies work independently of the API.

## Local development

Use Node 22 and npm. Run `npm ci` then `npm run dev`. Open the URL printed by Vite, including /Portfolio-FE/.

- `npm run build` type-checks and builds dist.
- `npx playwright install chromium` then `npm test` runs browser tests against dist with intercepted API calls. CHROME_BIN can point to an existing Chromium executable.
- `npm run portable` builds portable/index.html with JavaScript, fonts and the PDF embedded. A browser may block API calls from local files. Test real services from an allowed HTTPS origin.
- `npm run preview` serves the production build.

## Public content

Edit `CAREER_DATES` and profile details in `data/profile.ts`, and project records in `data/projects.json`. Career elapsed durations update dynamically on the client using `Asia/Kolkata` calendar months. Update employment history dates in `components/About.tsx` when needed. The LinkedIn link stays hidden until `profile.linkedin` is populated. The public résumé omits private contact details and client names. Update `resume.html` and print it to `data/resume.pdf` using A4 with headers and footers turned off. Verify the mailbox, dates and role descriptions before release.

## Services

Set `VITE_API_BASE_URL` in `.env.local` or as a GitHub Actions repository variable to override the existing Render endpoint in `services/api.ts`. Include the `/api` suffix. The backend must allow your frontend origin. Chat posts `{message}` to `/ai/chat` and reads `{reply}`. Contact posts `{name,email,message}` directly to Formspree (`VITE_FORMSPREE_URL` overrides the default endpoint in `services/api.ts`) and expects `{ok:true}`. Keep provider credentials on the server. Never put them into Vite variables.

## Deployment

The workflow runs checks for pull requests and deploys passing main builds using GitHub Pages. Before deploying select Settings → Pages → Build and deployment → Source → GitHub Actions. The default base path is /Portfolio-FE/. Change vite.config.ts and the Playwright base URL if renaming the repository.

## Editing case studies

Edit data/projects.json, then build again. The second object (erp-modernization) and third object (portfolio-assistant) already have full detail pages. Keep id stable for existing bookmarks. Use overview for the preview card, problemStatement and solution for the case study, and arrays of strings for responsibilities, impact and techStack.backend. Optional githubUrl and demoUrl enable links. The first two entries are employment projects shown on Experience. The assistant gets answers from the backend and does not automatically ingest this JSON.

Chat waits up to 90 seconds for a cold backend; contact waits up to 20 seconds for Formspree. Contact is never automatically resubmitted after a timeout.
