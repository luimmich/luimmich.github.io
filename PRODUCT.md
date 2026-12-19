# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences weighted equally: philosophy peers, selection committees, journals, and event organizers evaluating Lu Immich's academic work; and design clients, collaborators, and employers evaluating her design practice. Both read in Portuguese or English.

## Product Purpose

Personal portfolio of Lu Immich, a philosopher and designer. It presents published philosophy writing and design projects in one place. Success is a visitor making contact: talk invitations, peer-review requests, collaborations, or design inquiries.

## Positioning

Philosophy leads. The through-line is investigating the relation between the social and the personal — analyzing oppressive social structures and designing interactions. Design practice supports and extends the academic identity rather than standing as a separate studio offer.

## Operating Context

Academic setting: PhD candidate in Philosophy at UFSM, where she also completed her master's and bachelor's degrees. Visitors arrive from CVs, PhilPeople, Google Scholar, Lattes, conference bios, or design referrals. They read publications, scan the design archive, and check the about/CV page before contacting.

## Capabilities and Constraints

- Static Eleventy site deployed to GitHub Pages; no backend, forms, or accounts.
- Portuguese is the base language; English mirrors every page, with language switching.
- Philosophy section lists publications with titles, venues, abstracts, and external links (Revista de Filosofia Paranaense, ANPOF, Controvérsia, UFPel chapter).
- Design archive and project pages for the K01 and K02 keyboards, DESAN identity, Leituras Queer, and Asterismo.
- About/CV page with bio, areas of expertise, languages, peer-review availability, and contact links (email, Lattes, GitHub, Instagram, PhilPeople, Google Scholar).
- Simple Scale, a standalone coffee-scale PWA, is served under `/simple-scale/` and is separate from the portfolio content.
- Contact happens by email and external profiles; there is no on-site messaging.
- The root `/` auto-routes English-browser visitors to `/en/`; explicit `/en/` URLs always stay English.

## Brand Commitments

Name: Lu Immich. Voice is first-person, personal, and bilingual (PT/EN). Existing site assets and project imagery are part of the record.

## Evidence on Hand

Real publication entries with abstracts and publisher links in `src/_data/philosophy.json`; project data and images in `src/_data/archive.json` and `src/assets/project-files/`; bio and CV content in `src/_data/about.json`; contact and profile links in `src/_includes/layouts/about.njk`. No testimonials, client logos, pricing, or benchmarks exist; do not fabricate them.

## Product Principles

1. Philosophy leads; design supports it without diluting the academic identity.
2. Both audiences are served equally; neither track is buried.
3. Every visit should make contact easy.
4. Publish only real work, real publications, and real project evidence.
5. Portuguese and English stay in parity.

## Accessibility & Inclusion

The build fails when an image lacks alt text, and interactive controls carry ARIA labels. Motion respects `prefers-reduced-motion`: reveals render in place, scrolling is instant, and parallax stops. No formal conformance standard has been recorded.
