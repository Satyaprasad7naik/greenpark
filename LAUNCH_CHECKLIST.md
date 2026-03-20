# Green Park Launch Checklist

## Pre-launch (Technical)
- [ ] All env variables set in Vercel dashboard
- [ ] Supabase RLS policies enabled on inquiries and subscribers tables
- [ ] Sanity CORS origins include production URL
- [ ] Resend domain verified (SPF, DKIM, DMARC)
- [ ] Turnstile key domain-locked to production URL
- [ ] Sentry DSN active and test error captured
- [ ] Plausible domain verified
- [x] `next build` passes with zero warnings
- [ ] Lighthouse: Performance > 90
- [ ] Lighthouse: Accessibility 100
- [ ] Lighthouse: SEO 100
- [ ] Contact form tested end-to-end on production
- [ ] Reduced-motion behavior tested
- [ ] 3D fallback tested on low-power device
- [ ] Open Graph image validated
- [x] `public/sitemap.xml` exists
- [x] `public/robots.txt` exists

## Pre-launch (Content)
- [ ] Copy approved
- [ ] Images optimized before upload
- [ ] Sanity content published
- [ ] Social links finalized
- [ ] Contact details verified
- [ ] Google map location verified
- [ ] Privacy and terms pages created

## Post-launch Monitoring
- [ ] Sentry: zero critical errors in first 24 hours
- [ ] Plausible: traffic and events visible
- [ ] Supabase: inquiries and subscribers rows arriving
- [ ] Email: guest confirmations not in spam
- [ ] Core Web Vitals passing in Search Console
