# VEQTRO Launch & Rollback Runbook (`launch/2026-12-07`)

## 1. Pre-Merge Checklist
1. Confirm all automated checks in **Acceptance Tests** pass on the Vercel preview deployment:
   - Zero forbidden copy (`0% lead-drop`, `Speed-to-Lead & Maps Audit Pilot`, `5–12 Days`, `within 2 business hours`, `Strictly 4`, `₹1k–₹2.9k`, `Board Tear-Sheet`, `Bebas`, `Outfit`, `Starter`/`Premium` tiers).
   - Every rendered price and launch SLA matches `config/offers.js` (`OFFERS`).
   - Pillar DOM order is A → B → C across desktop, mobile (`390px`), and keyboard tab order.
   - Audit modal form enforces required consent, silently drops honeypot submissions, sends attribution + consent metadata, and exposes WhatsApp + `mailto:` fallbacks cleanly on network error.
   - Estimator outputs exact model values (`assets/veqtro-leak-model.js`), toggles INR/USD/GBP cleanly, and prints as one clean A4 page.
   - `CONFIG.FOUNDER.enabled` and `CONFIG.CASES` states match owner sign-off (default hidden when unpopulated).
2. Confirm owner supplied or accepted defaults in `config/offers.js` (`CONFIG.FOUNDER`, `CONFIG.CASES`, `CONFIG.RESPONSE_SLA_TEXT`, Privacy Policy legal note).
3. Record the **current production deployment URL** in Vercel → Deployments before promoting or merging `launch/2026-12-07` into `main`.
4. Submit one end-to-end test audit request on the preview deployment (`utm_source=wa&utm_medium=msg&utm_campaign=tn-launch-dec26&utm_content=smoke-test`) and verify the row lands in the CRM / Google Sheet webhook destination with `consent=true`, `consent_text_version`, and UTM fields.

## 2. Merge & Production Smoke Test
1. Merge `launch/2026-12-07` into `main` (or promote preview after owner sign-off).
2. Smoke-test on a real phone (**iOS Safari** and **Android Chrome** over mobile data):
   - `https://veqtro.vercel.app/`
   - `https://veqtro.vercel.app/paid-ads-maps-seo`
   - `https://veqtro.vercel.app/whatsapp-conversion-ops`
   - `https://veqtro.vercel.app/content-motion-studio`
   - `https://veqtro.vercel.app/dental-clinics`
   - `https://veqtro.vercel.app/sitemap.xml` and `https://veqtro.vercel.app/robots.txt`
3. Open the estimator, switch INR → USD → GBP → INR, and verify legible wrapping with zero horizontal overflow.
4. Open the audit modal, test inline validation on blank email/consent, verify Calendly booking embed loads, and confirm Esc closes cleanly.

## 3. Instant Rollback Procedure
If a critical bug, webhook break, or layout regression appears after go-live:
1. Open **Vercel Dashboard → veqtro → Deployments**.
2. Locate the **previous Production deployment URL** recorded in Step 1.3.
3. Click **`...` → Promote to Production** (takes effect globally within ~30 seconds without waiting for a rebuild).
4. Optionally revert `main` via `git revert <merge-commit>` on local repo and push.

## 4. Day-1 Monitoring
- Compare `form_open` vs `form_submit` vs `form_error` event counts in webhook logs.
- Watch Vercel Functions logs (`/api/lead`) for non-2xx responses or CORS/CSP violation reports.
- Confirm zero 404s across `/paid-ads-maps-seo`, `/whatsapp-conversion-ops`, `/content-motion-studio`, `/dental-clinics`, `/assets/og.png`, `/assets/fonts/*`.
- Re-run mobile & desktop Lighthouse audits against production URL after DNS/edge cache warm-up.
