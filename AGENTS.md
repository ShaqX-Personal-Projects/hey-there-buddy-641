# AGENTS.md

- Third-party embeds that set cookies/trackers (Planway iframe) render only after explicit consent via `CookieConsentContext` (`planway-consent`, 12 months); why: Danish cookie rules — Planway loads Meta/Google before consent.
- No analytics or marketing scripts and no site-wide cookie banner; why: site itself only stores user-chosen preferences.
- Fonts are self-hosted via @fontsource imports in main.tsx; never add Google Fonts links; why: avoids IP transfer to Google without consent.
- Legal pages (privacy, cookie, terms) are bilingual inline via `useLanguage` and share `components/legal/LegalLayout`; why: legal text must match in da/en.
- Cancellation terms must be identical in dictionaries (booking.policies, cancellationNotice, contact.cancellation) and TermsConditions.tsx.
