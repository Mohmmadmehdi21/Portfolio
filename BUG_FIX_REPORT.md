# Portfolio Bug Fix Report

## Original issues

- The homepage hydration report points to `About.tsx` and shows `data-ai-detector-processed="true"` on the profile image plus an absolutely positioned injected `<div>`.
- The contact form can report a generic validation failure despite filled fields, and the user-facing result does not consistently distinguish validation, configuration, and delivery errors.
- Next image optimization reports an LRU cache size of zero and repeatedly fails to write optimized images.

## Confirmed causes and findings

### Homepage hydration

- The reported attribute and overlay do not appear in the repository. `About` and the image container render from static profile data, and the `next/image` source, alt text, sizing, and conditional branch are deterministic between server rendering and the first client render.
- Homepage browser APIs, GSAP, random particle placement, and WebGL setup run from effects or event handlers after hydration. `useReducedMotion` and `useMediaQuery` start with the same value on server and client and update in effects.
- The profile image exists at `public/images/profile.jpg`.
- The supplied evidence is consistent with a browser extension or other client-side injector, but the extension origin has not been confirmed by comparing normal Chrome with clean Incognito. No app code was added to suppress or compensate for the injected DOM.
- A later hydration trace shows `fdprocessedid` on many buttons as well as the image-detector injection. That attribute is commonly associated with the McAfee WebAdvisor extension, but the specific installed extension was not independently checked in the browser.

### Image optimization cache

- Found a zero-byte AVIF cache file in `.next/cache/images`. Next.js 15.5.31 counts cached image bytes when restoring its disk-backed LRU; this corrupt entry has size zero, which causes the reported error and can poison cache initialization for later requests in the same process.
- The source images are non-empty and Sharp successfully encoded the profile image to AVIF, WebP, and JPEG during local inspection. The evidence points to a corrupt cache entry, not a bad source image or unsupported encoder.
- Removed the existing zero-byte entry and added a narrow startup cleanup for zero-byte image-cache files before the standard `npm run dev` and `npm run start` commands. A running Next process must still be restarted to clear its in-memory failed cache initialization.

### Contact form and API

- Client validation enforces minimum lengths (name 2, subject 3, message 12) and the old handler replaced specific validation issues with one generic status message. This explains why fields could look filled yet submission still showed the generic message.
- The old handler validated React state only. Browser autofill can populate controls without updating that state in some browser paths.
- The API already had Resend and HTTPS webhook transport, server-side schema validation, HTML escaping, honeypot and in-memory rate limiting. Existing local edits also added periodic rate-limit map pruning and Resend response logging/plain-text content; these were preserved.
- `.env.local` contains values for the Resend key, destination, and sender (values intentionally not recorded here). The webhook is not configured. No email was sent during this audit.

## Files changed

- `src/components/sections/Contact.tsx`: submission reads actual form controls (including autofill), trims visitor fields, synchronizes React state, retains entered values on failure, shows the first specific validation error, and maps HTTP 429 to the requested message.
- `src/lib/validation.ts`: required-field minimum errors now use direct field-specific wording.
- `src/app/api/contact/route.ts`: caps request bodies at 10 KB, returns the requested 429/503/delivery messages, requires an explicit sender when Resend is active, and requires a Resend message ID before reporting success. Existing protections and locally present edits remain.
- `.env.example`: documents that `CONTACT_FROM_EMAIL` must be provided as a Resend-verified sender rather than implying the default test sender is a production configuration.
- `scripts/clean-next-image-cache.mjs`: removes only empty image cache files from Next's production and development image-cache directories, preserving all non-empty optimized images.
- `package.json`: runs that cleanup automatically before `dev` and `start`.

## Fixes implemented

- Form submission now uses the form’s live values as the source for validation and POST, covering autofill and whitespace-only entries.
- Client validation still highlights each affected field and now explains the actual first validation problem. Server errors retain their own API response message, so missing email configuration cannot become a client validation message.
- API body size is checked from both `Content-Length` and the actual request body. Rate limiting, honeypot protection, input length limits, and escaped HTML remain enabled.
- Resend continues sending to `CONTACT_TO_EMAIL` with the visitor email in `reply_to`; credentials remain server-only. Provider failures do not return a success response.
- The current empty cached image was removed. On future `npm run dev` or `npm run start` launches, any zero-byte AVIF/GIF/JPEG/PNG/WebP cache files are removed before Next initializes its LRU cache.

## Verification

- `npm run typecheck`: passed.
- `npm run lint`: passed with no ESLint warnings or errors (`next lint` emitted its deprecation notice).
- `npm run build`: passed; static pages and project detail pages were generated.
- Image-cache cleanup: removed the single zero-byte AVIF entry found; a follow-up scan reported zero zero-byte files in `.next/cache/images`.
- Production `next start`: announced ready on port 3100. The isolated shell could not connect to its listener, so HTTP page/API smoke checks did not complete. Port 3000 was already occupied.
- Chrome normal-profile versus Incognito comparison: not performed in this environment. The extension source therefore remains unconfirmed.
- Restart verification after cleanup: not completed because the local production listener could not be reached. Restart the existing Next process with `npm run dev` or `npm run start`; the new prestart hook will clean the cache first.
- Contact API response and real Resend delivery: not exercised. No claim of successful email delivery is made.
- Gallery, resume, project, network console, responsive, keyboard, and animation checks were not browser-tested. Their routes compiled in the production build.

## Remaining configuration and manual checks

- Provide `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and a Resend-verified `CONTACT_FROM_EMAIL` in the production environment. The key must remain server-side. Current local values are not reproduced in this report.
- Submit the form in a normal browser and clean Chrome Incognito. Compare the initial About image DOM and console output to identify whether an extension adds the reported attribute and overlay.
- Send a real contact message in an authorized production-like environment to verify Resend acceptance and inbox delivery. Provider acceptance is not proof of final inbox placement.
- The API rate limiter remains in-memory and per-process, so it is best-effort across serverless instances and cold starts as already documented in code.
