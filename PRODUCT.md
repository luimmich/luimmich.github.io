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
- About/CV page with bio, areas of expertise, languages, peer-review availability, email, and links to GitHub, Instagram, PhilPeople, Google Scholar and a locale-specific academic profile (Lattes in Portuguese, ORCID in English).
- Contact happens by email and external profiles; there is no on-site messaging.
- Only `/` checks the language saved by the visitor. Without a saved choice, browsers reporting a language starting with `pt` stay on `/`; all others go to `/en/`. Direct links to other pages keep their language.

## Brand Commitments

Name: Lu Immich. Voice is first-person, personal, and bilingual (PT/EN). Existing site assets and project imagery are part of the record.

## Evidence on Hand

- Publications, abstracts and publisher links: `src/_data/philosophy.json`.
- Design categories and previews: `src/_data/archive.json`. Project descriptions and credits live in `src/pt/project-pages/` and `src/en/project-pages/`, with assets in `src/assets/project-files/`.
- Bio and CV: `src/_data/about.json`. Contact links: `src/_includes/layouts/about.njk` and `src/_data/site.json`.

Do not fabricate testimonials, client logos, pricing or benchmarks.

## Product Principles

1. Philosophy leads; design supports it without diluting the academic identity.
2. Both audiences are served equally; neither track is buried.
3. Every visit should make contact easy.
4. Publish only real work, real publications, and real project evidence.
5. Portuguese and English stay in parity.

## Accessibility & Inclusion

The `image` shortcode fails the build if its alt text is missing or empty. Provide descriptions and accessible control names in each page’s language. With reduced motion enabled, the site skips the intro, reveals content in place, scrolls instantly and disables parallax. No formal conformance standard has been recorded.
