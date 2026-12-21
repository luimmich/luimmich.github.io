# Make Lu’s research and design credits easier to find

Implementation plan for *O trabalho que o site deixa em segundo plano* (21 Dec 2026, pp. 1–8). Each checkbox is a separate change. Work in PT and EN together. Start with **1A–1C**; skip any item waiting on evidence. The two tracks in **2** and **3** can proceed independently.

## Verdict

**The strongest finding is about attribution.** A visitor can see the directory in Design without learning who built it. A reader can open the Sigur Rós chapter without learning who edited or designed the volume. The first gap is verified; the second needs the book’s credits before publication. Fix those paths before changing the visual design.

| Finding | Decision | Why |
| --- | --- | --- |
| Missing links, imprecise citations, roles scattered across pages (pp. 5–7) | **Fix** | Reproducible in the source. They make specific work harder to find, cite or attribute. |
| A dated CV and a short selection accessible from About (pp. 1–3, 8) | **Adopt in stages** | About has profiles and a review FAQ, but no dated record. A committee needs a scannable document; a client needs evidence of a decision. Neither needs a second site. |
| The suggested biography, three featured projects and fixed homepage order (pp. 3, 6, 8) | **Adapt or test** | Useful examples, not evidence that this wording or order performs better. The 18 references are a qualitative sample, not visitor tests. The report did not inspect Lattes. |
| Copy senior academics’ CV conventions, infer qualifications, or turn every project into a UX case study | **Avoid** | Career stage and audiences differ. Don’t infer AOS/AOC, CEFR levels, peer review, awards or measured impact. Keep the personal voice and the work itself prominent. |

**Design constraint:** Philosophy leads; both paths matter. About and the CV are for reading and quick decisions. The bookshelf, folders and project galleries are for exploration. Keep both, using existing typography, ordinary text links, first-person copy and original imagery. Follow [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md). No new framework, CMS or global navigation redesign.

## 1 · Fix what can ship now

- [ ] **1A — Correct the publication trail** (p. 5). In `src/_data/philosophy.json` use **Revista Paranaense de Filosofia** in both languages. Replace the two PhilPapers redirects with the direct DOIs: [Bettcher](https://doi.org/10.33871/27639657.2026.6.1.11909) and [Ásta](https://doi.org/10.4013/con.2025.212.10). Fix `se da` → `se dá` in `src/pt/filosofia.njk` and `permanencia` → `permanência` in `src/_data/philosophy_groups.json`. **Done:** open both articles from each language; the same work remains selected after switching languages. Keep all four existing publication IDs.

- [ ] **1B — Connect the directory now** (p. 6). In `src/_data/archive.json`, both `mtsf-mobile.jpg` entries have `url: "#"`; `src/_includes/layouts/design.njk` therefore renders no link. Point them to [the directory](https://mtsf.com.br/) until 3B exists. Give this link a localized visible name, e.g. “Abrir diretório: Mulheres Também Sabem Filosofia” / “Open directory: Mulheres Também Sabem Filosofia”. The template currently looks up titles in `home.json`; don’t force a homepage listing just to get a caption. In `philosophy_groups.json`, make Lu’s design and programming role explicit, crediting Camila Barbosa for concept and coordination. **Done:** keyboard and touch users can reach the working directory from both Interaction folders and identify Lu’s role in Philosophy.

- [ ] **1C — Label the actual download** (p. 7). In both `project-asterism.njk` files, label the existing link “Instruções (PDF em português)” / “Instructions (PDF in Portuguese)”. **Done:** the language is clear before download. Don’t advertise an English manual until a reviewed file exists and `.eleventy.js` copies it.

- [ ] **1D — Reconcile Leituras Queer** (p. 6). In both `project-leituras-queer.njk` files, align the short credit with `philosophy_groups.json` and the project text: founding, coordination, identity and website. Replace the claim of a direct reduction in cognitive load with what the infographic shows. Keep the shared reading method. **Done:** the role is visible before scrolling, fits the mobile cover and agrees with Philosophy. Confirm current tenure before using present tense.

## 2 · Give readers a citable record

- [ ] **2A — Make the existing four works citable** (pp. 2, 5, 8). Extend `src/_data/philosophy.json` only with missing citation data: published title, year, contributors, venue/volume, issue, pages and full-text language where applicable. Keep translated titles for navigation; show the published Portuguese title in English citations. Distinguish articles, chapter and public column. In `src/_includes/base.njk`, stop describing every entry as a sole-authored `ScholarlyArticle`; match type and contributors or omit unsupported details. **Done:** a reader can copy each citation and follow its source. Check the generated JSON-LD parses and matches the visible record.

- [ ] **2B — Add the edited volume** (pp. 5–6; needs the imprint). Check [UFPel’s credits](https://wp.ufpel.edu.br/nepfil/files/2026/09/SDF_MT.pdf#page=7) for *Transformando a Filosofia através da escrita de mulheres e pessoas trans*, editor order, publisher, year and design credits. Add a separate record with one new stable ID shared by PT/EN; distinguish five co-editors from the chapter’s two authors. Verify printed pp. 331–342 against the body. Keep the working `#page=342` destination on `sontag-01`: PDF position and printed pagination differ. **Done:** both records stand alone, link to each other and fit the open shelf on a small phone. No fabricated abstract.

- [ ] **2C — Publish a dated, selected academic CV** (pp. 1–3, 8; needs Lu’s approval, not 2B). Prefer a printable HTML page per language using the existing Eleventy route pair and shared layout. If maintained, accessible PT/EN PDFs already exist, link them instead and configure passthrough only as needed. Don’t maintain two parallel CVs per language. Label the selection and last substantive update. Include affiliation, approved thesis question, research areas, degrees and dates, publications from 2A, coordination and confirmed teaching, service, funding and talks. Omit empty sections. Retain Lattes in PT and ORCID in EN. **Done:** a committee can open, print and share a dated record without operating the bookshelf. Never publish private reviewer details or treat an event listing as proof of participation.

- [ ] **2D — Offer “Ver em lista” / “View as list”** (p. 8; after 2C). From `src/_includes/layouts/philosophy.njk`, link to the CV’s publications anchor if the CV is HTML. Otherwise render a native disclosure from the same publication data. Avoid a second manually curated bibliography or a new JS view switch. **Done:** all citations are reachable by keyboard without opening individual spines; existing deep links, browser Back and language switching still work.

## 3 · Show the contribution, one project at a time

Use `src/pt/project-pages/` and `src/en/project-pages/` in pairs. Follow [the project recipe](readme.md#adicionar-um-projeto). For each case: show one real deliverable, name Lu’s role and collaborators, explain one choice and link to the result. Keep the short role in `team`: the mobile layout places `description_html` **after** the images. Don’t move the gallery or change the cover animation to solve a copy problem.

- [ ] **3A — K01 and K02** (p. 7; can ship separately). Lead [K01](https://github.com/luimmich/K01) with reused components, hand wiring and firmware. Lead [K02](https://github.com/luimmich/K02) with the Ferris Sweep 2 Half-Swept redesign, changed outline, relocated controls and assembly manual. Keep Aline Dal Pont’s photography and K02 art credits. Describe adjustable positioning, not injury prevention. Distinguish the [2024 release and 2025 manual corrections](https://github.com/luimmich/K02/releases); agree on the displayed milestone before changing `home.json`. **Done:** the openings distinguish the two keyboards. Add a build photo or comparison only with accurate, cleared material. Press coverage is not an award.

- [ ] **3B — Directory case** (p. 6; after 1B). Reuse `src/assets/project-files/mtsf/mtsf-mobile.jpg`. Add a search-to-profile example with approved imagery and explain one interface decision, separating it from team-defined categories. Link to the live project and [team credits](https://mtsf.com.br/about). **Done:** both archive links now open the localized case; the case leads to the working directory. Don’t expose private profile data.

- [ ] **3C — Editorial case** (p. 6; after 2B and image clearance). Show the cover, contents and a chapter opening. Explain one typographic choice. Separate cover, cover image and layout from co-editing and chapter authorship. **Done:** the Graphic folder, book entry and case link to the appropriate localized destinations in both directions.

- [ ] **3D — Asterismo** (p. 7). Lead with drawing without discussing meaning, framing a constellation and recombining words. Surface the 45–90 minute duration, materials and manual access using [the local instructions](src/assets/project-files/asterismo/asterismo-instrucoes.pdf), pp. 4–7. Give a tested group size only if confirmed. **Done:** a curator can plan a session; board export and timer still work.

- [ ] **3E — DESAN** (p. 7). Use two existing applications, e.g. poster and mug. Explain one observable change in scale, color or the “D” and what stays recognizable. **Done:** the reader can see the specific comparison without a generic claim about impact.

## 4 · Make About a useful starting point

- [ ] **4A — Tighten the introduction** (pp. 3, 8). In `src/_data/about.json`, lead with UFSM, the approved research question and one concrete design example. Keep the portrait, coffee and Laika; retain specialist terminology on Philosophy. Align titles and metadata in `src/_data/locales.js` and `src/_includes/base.njk` only after confirming doctoral status. **Done:** a new reader can describe both practices from the introduction. The PDF’s copy is a draft, not an approved quotation.

- [ ] **4B — Link to real destinations** (after 2C; no need to wait for new cases). In `src/_includes/layouts/about.njk`, add plain “CV acadêmico” / “Academic CV” and “Projetos selecionados” / “Selected projects” links near the intro. Start with a compact title + role list on About using existing cases; add 3B/3C when live. Keep one email in `#contact` and a direct path to it. **Done:** both paths work without opening a folder or accordion; mobile intro, contact order and footer behavior still pass `test/browser.test.js`.

- [ ] **4C — Replace ambiguous qualifications** (p. 8). Swap language percentages for confirmed reading, presenting or reviewing capabilities. Keep coffee as personality, not a proficiency scale. Link design practices to work instead of duplicating the project list. Separate availability for invitations from completed service; preserve the current conditional wording unless Lu approves a stronger offer. **Done:** no inferred CEFR level or hidden percentage; visible FAQ and structured data agree. If both charts retire, remove their unused template/styles and update `DESIGN.md` in the same change.

## 5 · Test before expanding scope

- [ ] **Compare two tasks before and after.** Ask one reader to find and open a specific article DOI. Ask another to identify Lu’s role in the directory, reach the live work and find email. Start from About and repeat from a direct Philosophy or Design link. Record first wrong turn, help needed and completion. Try PT/EN and phone/desktop. Success means correct attribution and completion without prompting, not a claim of statistical improvement.
- [ ] **Only if readers still get lost:** try “Sobre e CV” / “About & CV” once a CV exists. If the cross-disciplinary work is still missed from Home, test one such project after the article in `src/_includes/home.js`. Preserve `homeDraw`, matching PT/EN data order, no-JS access and the small-screen row limit. Change one thing at a time. Keep the current shuffle and contact order if the tasks already succeed.

**Release check for each site change:** Node 24, `npm run build` then `npm test`; check Chrome ran (`CHROME_BIN` if needed). Extend `test/site.test.js` for publication ID parity, citation links and localized destinations; use `test/browser.test.js` for changed interactions. Manually check external links and PDFs, keyboard focus, touch, reduced motion and long labels at 375×667, 390×844 and 1440×900. Edit `src/`, never `_site/`. Keep published URLs, fragments, credits, localized alt text and accessible names.

## Evidence and questions for Lu

- **Checked:** [journal record](https://periodicos.unespar.edu.br/rpfilo/article/view/11909), [Crossref 2026](https://api.crossref.org/works/10.33871/27639657.2026.6.1.11909) and [Crossref 2025](https://api.crossref.org/works/10.4013/con.2025.212.10) support the journal correction and article ranges 107–121 and 150–163. The directory team, keyboard repositories and local manual support the roles and descriptions above. [UFSM’s listing](https://www.ufsm.br/cursos/pos-graduacao/santa-maria/ppgf/busca?area=teses-e-dissertacoes&page=2&q=&sites%5B0%5D=556) lists a master’s defense on 4 Aug 2025 with Marcos Fanton; that is not a degree conferral date.
- **Still to check:** the UFPel file and ANPOF page were not retrievable during this review. Confirm the imprint, printed pages, column date and collaboration before publishing. Don’t infer Industrial Design enrollment, a delivered EOSIC talk or any missing Lattes history.
- **Before 2C/4A:** Do you already maintain public CV files, or should the site be the printable source? Which doctoral designation and short thesis formulation do you approve?
- **Before the relevant case or profile update:** confirm the book credits and image permissions, K02’s preferred date label, tested Asterismo group size, languages for professional tasks and current availability. Leave unconfirmed details out; they don’t block unrelated work.
