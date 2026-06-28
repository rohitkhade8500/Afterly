# Afterly

**A gentle, guided assistant for everything that has to be handled after losing a loved one** — accounts to close, agencies to notify, paperwork to file — all in one calm place.

## The problem

When someone dies, the people left behind inherit a second, invisible burden: the admin. There are often more than a hundred separate tasks — closing bank accounts, notifying pensions and government offices, claiming benefits, cancelling subscriptions — scattered across institutions that each demand the same documents in slightly different ways, all while the family is grieving.

## What Afterly does

1. **Personalized checklist** — a few gentle questions produce a step-by-step plan tailored to the situation.
2. **Ready-to-send letters & forms** — pre-filled for each bank, agency, and provider.
3. **Progress tracking & reminders** — time-sensitive steps are flagged; nothing slips through.
4. **Document vault** — store the death certificate and IDs once, reuse everywhere.
5. **Family sharing** — invite siblings or an executor so no effort is duplicated.

## Tech stack

- **Frontend:** React + Vite + **Tailwind CSS** (warm, calm, accessible design)
- **Backend:** Node + Express (waitlist + contact endpoints)

```
afterly/
├── server/                # Express API (/api/waitlist, /api/contact, /api/health)
└── client/                # React + Tailwind landing page
    └── src/components/     # Hero, About, Mission, Stats, Features, HowItWorks,
                            # ChecklistDemo (interactive), Compare, Pricing, FAQ,
                            # Contact, Footer, LegalModal (Privacy + Terms)
```

## Getting started

```bash
npm run install:all   # install root + server + client
npm run dev           # run API (5002) + UI (5175) together
```

- UI: http://localhost:5175
- API: http://localhost:5002

The Vite dev server proxies `/api` to the backend.

## Notes
- Update the founder name/bio in `client/src/components/About.jsx` and emails in `Contact.jsx` / `LegalModal.jsx`.
- The Privacy Policy and Terms are a starting template — have a legal professional review them before launch, especially given the sensitive data involved.
- The "Try it" checklist is a client-side preview; the full product would generate deeper, jurisdiction-aware plans and prepare the actual paperwork.
