# Deployment Readiness - Sequential Execution

## 1) Environment Setup
1. Copy `.env.example` to `.env.local` for local testing.
2. Configure all variables in Vercel Project Settings for production.
3. Confirm `NEXT_PUBLIC_SITE_URL` matches the final primary domain.
4. Set `SANITY_REVALIDATE_SECRET` in both Vercel and Sanity webhook config.

## 2) Data and Third-Party Services
1. Create Supabase tables: `inquiries`, `subscribers`.
2. Enable RLS and create safe insert policies for service role usage.
3. Verify Resend domain (SPF/DKIM/DMARC).
4. Verify Cloudflare Turnstile keys and production domain lock.
5. Verify Plausible domain.

## 3) Sanity Studio and Content
1. Open `/studio` and sign in.
2. Publish required documents: site settings, hero, story, offerings, testimonials, metrics, SEO.
3. Configure Sanity webhook to `POST /api/revalidate` with `x-revalidate-secret`.

## 4) Build and QA Gates
1. Run `npm run lint`.
2. Run `npm run build`.
3. Check desktop + mobile rendering.
4. Verify reduced-motion behavior with OS preference enabled.
5. Verify contact and newsletter success/error states.

## 5) Production Verification
1. Validate `/robots.txt` and `/sitemap.xml`.
2. Validate Open Graph image and social metadata.
3. Trigger one contact and one newsletter submission in production.
4. Confirm records in Supabase and mails in inbox.
5. Confirm Plausible event capture and Sentry readiness.
