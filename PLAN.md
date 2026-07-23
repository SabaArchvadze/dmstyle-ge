# DMS Beauty Center — Website Plan (dmstyle.ge)

Handoff plan for implementation. Follow this document. Prefer judgment over inventing features not listed here. Do not add AI-looking UI (pills, glow, purple gradients, soft “startup” cards, emoji).

---

## 1. Goal

Static, bilingual (KA primary / EN switch) informational site for **DMS Beauty Center** (“Do My Style”).

Visitor should immediately feel the brand, then find:

- Branches (4 locations)
- Staff per branch (who they are, experience, what they do)
- Procedures (current + upcoming)
- Clear ways to book: **call** or **Facebook message**

Prices stay off-site or as “contact us” → FB / phone. Use placeholders for photos, bios, hours, and service details until the client fills them.

**Deploy:** static build to DirectAdmin (proservice.ge), fully replace current WordPress / under-construction page on `dmstyle.ge`.

---

## 2. Confirmed business facts

| Item | Value |
|------|--------|
| Brand | DMS Beauty Center / Do My Style |
| Domain | dmstyle.ge |
| Central phone | `032 2 19 26 46` → links as `tel:+995322192646` |
| Email | `carrierdms@gmail.com` |
| Facebook | https://www.facebook.com/DMSBeautyCenter/ |
| Instagram | https://www.instagram.com/dms_beauty_center/ |
| Booking | Phone + Facebook messaging (primary). Instagram secondary social. |

### Branches (4)

| ID / slug | Area | Address (KA) |
|-----------|------|----------------|
| `mirian-mepe` | დიდი დიღომი | მირიან მეფის #84ა |
| `parnavaz-mepe` | დიდი დიღომი | ფარნავაზ მეფის #1 |
| `nutsubidze` | საბურთალო | ნუცუბიძის მე-4 პლატო, 38ა კორპ. |
| `khizanishvili` | გლდანი | ხიზანიშვილის #21 |

EN labels for UI: Didi Digomi (Mirian Mepe), Didi Digomi (Parnavaz Mepe), Saburtalo (Nutsubidze), Gldani (Khizanishvili).

Assets already in project context: DMS circle logo (deep plum calligraphy), storefront photo (black / white / magenta). Copy logo + storefront into `public/` when scaffolding.

---

## 3. Stack

| Choice | Why |
|--------|-----|
| **Astro** (static output) | Multi-page, fast, plain files for DirectAdmin |
| TypeScript | Typed content models |
| Minimal client JS | Language switch, branch panel, header mega-menu, light motion |
| **No backend**, no CMS, no auth for v1 |
| Content in `src/data/*.ts` (or JSON) | Easy for client to fill later |

### Scripts / deploy

- `npm run dev` — local
- `npm run build` — `dist/`
- Upload **contents of `dist/`** into DirectAdmin `public_html` (replace WP)

### Code quality

- Clean, professional code. **No filler comments**, no “this component does X” noise.
- Comments only when non-obvious (e.g. language switch edge case).

---

## 3b. Language & naming (plain words only)

Write like a real salon site — normal Georgian and English. **No fake “tech product” voice.**

**Do not use** buzzword / generator-style names in UI copy, section titles, CSS/class/component names, or README. Examples of what to avoid (non-exhaustive):

- InfraPanel, ControlDeck, Nexus, Hub, Orbit, Prism, Aura, Lumina, Velvet, EssenceForge  
- meshy, topological, seamless ecosystem, curated journey, elevate your ritual, unlock your glow  
- “next-gen”, “AI-powered”, “immersive experience”, “reimagine beauty”

**Prefer plain labels**, e.g.:

| Bad | Good |
|-----|------|
| BranchNexus / LocationOrbit | Branches / ფილიალები |
| StaffGridMesh | Staff / თანამშრომლები |
| ServicePrism | Services / პროცედურები |
| BookPortal | Book / დაჯავშნა |
| HeroAtmosphereEngine | just the home hero — no fancy name needed |

Component/file names: `Header`, `Footer`, `BranchExplorer`, `StaffList`, `ServiceList` — boring is good.

Marketing copy: short, concrete. “ოთხი ფილიალი თბილისში”, “დაგვირეკეთ ან მოგვწერეთ Facebook-ზე” — not poetic SaaS slogans.

---

## 3c. GitHub

Include repo setup as part of delivery (when the user asks, or at the end of scaffolding if they say to).

1. `git init` in the project (if not already a repo)
2. Add a solid `.gitignore` (`node_modules/`, `dist/`, `.env`, OS junk)
3. Create a GitHub repo on the user’s account via `gh` (ask for **public vs private** and exact repo name if unclear — default suggestion: `dmstyle` or `dmstyle.ge`)
4. Commit with a normal message (e.g. “Initial DMS Beauty Center site”)
5. Push: `git remote add origin …` then `git push -u origin main` (or `master` if that’s their default)
6. Do **not** force-push, change git config, or commit secrets

README: how to install, run, build, deploy to DirectAdmin, and edit `src/data`. Plain English. No hype.

---

## 4. Design direction (editorial, not “startup template”)

### References to emulate (feel, not clone)

1. **Dessange-style** — monochrome chrome, spaced uppercase nav, serif display moments, sharp rectangular CTAs, generous whitespace, vertical photo strips, photography as the color.
2. **Squarespace-style mega-menu** — dark panel, left list (branches or service groups), middle detail text, right vertical image. Use this pattern for **Branches** (and optionally Services) navigation / in-page switcher.

### Brand application (not purple SaaS)

- **UI base:** black, white, soft gray. Flat. Sharp corners. Thin rules/dividers.
- **Accents (sparse):**
  - Deep plum from logo (~logo purple) for logo mark / rare text accent
  - Magenta (~storefront `#D0008F`) as thin underlines, active state, hairline accents — like the real signage — **not** gradients, glows, or purple-washed backgrounds
- **Typography:**
  - Display / campaign titles: elegant **serif**
  - Nav, labels, UI: clean **sans**, often uppercase + letter-spacing
  - Load via Google Fonts or similar (e.g. something like Cormorant / Libre Baskerville + DM Sans / Manrope — pick concrete pair in implementation; **not** Inter/Roboto/Arial as the voice)
- **Imagery:** full-bleed or editorial strips; placeholders = muted gray fields with thin border or subtle brand wash, labeled in KA/EN. Prefer storefront/logo over abstract blobs.
- **Motion (2–3 intentional):** mega-menu open/close; branch selection crossfade (list + image + staff); one restrained page enter or scroll reveal. No continuous glow, particle, or bounce spam.
- **Cards:** avoid. Use whitespace, rules, and grids. Exception: interactive hit targets that need a clear clickable region (e.g. staff row) — then flat, not shadowed “card UI”.
- **Buttons:** sharp rectangles (black fill / white text or outline). No capsules, no pill clusters, no soft shadows stacks.

### Hero budget (home)

First viewport ≈ one composition:

- Brand (logo / DMS) as hero-level signal
- One headline + one short supporting line
- One CTA group (Book / Branches or Services)
- Dominant visual plane (editorial image strip or full-bleed atmosphere — **not** inset rounded media cards)

No stats strips, promo chips, or floating badges on the hero.

---

## 5. Information architecture

### Routes

| Route | Purpose |
|-------|---------|
| `/` | Brand home |
| `/branches` | All locations + interactive branch explorer |
| `/branches/[slug]` | Deep link / SEO page per branch (staff + address) |
| `/services` | Procedures list (current + coming soon) |
| `/about` | Short brand story placeholders |
| Contact | Footer + header CTA (no separate page required; optional `/contact` if cleaner) |

### Header (Dessange-like)

- Left: logo / wordmark
- Center: nav — Home, Branches, Services, About, Contact (KA labels primary)
- Right: language `KA | EN`, **Book** CTA (sharp rect)

**Book CTA behavior:** open a small flat panel or split actions — Call (`tel:+995322192646`) and Facebook (page / Messenger). Prefer real Messenger deep link if available (`https://m.me/...`); otherwise Facebook page URL. Do not invent a booking backend.

### Branches mega-menu / explorer (Squarespace-inspired)

**Left:** 4 branches  
**Middle:** area name, address, short blurb placeholder, CTA Call / FB  
**Right:** storefront/interior image (placeholder or provided photo)  

On select: animate panel content (crossfade). Same interaction pattern can power the main `/branches` page body.

### Staff (per branch)

List/grid of people with: photo placeholder, name, role, years/experience placeholder, short bio placeholder, procedures they do (tags as **text/links**, not candy pills — small uppercase labels with hairline border OK if restrained).

### Services

Grouped categories (placeholders OK), e.g.:

- თმის მოვლა / Hair  
- მანიკური-პედიკური / Nails  
- კოსმეტოლოგია / Cosmetology  
- ეპილაცია / Epilation  
- მასაჟი / Massage  
- სხვა / Other  

Each item: name, short description, “ფასისთვის დაგვიკავშირდით” → phone / FB. Section for **მალე** / Coming soon.

Suggested categories aligned with known public offerings (HotSale etc.): salon services, nails, cosmetology, epilation, massage, solarium — confirm/adjust with placeholders; client will edit data file.

---

## 6. i18n

- Default locale: **ka**
- Switch toggles **en** (persist in `localStorage` + optional `?lang=` or path strategy)
- Preferred simple approach for Astro static: one set of pages, dictionary in `src/i18n/ka.ts` + `en.ts`, client or Astro prop for current lang; **or** `/` + `/en/` mirrored routes. Pick one and keep consistent.
- All UI chrome + placeholder marketing copy in both languages from day one (placeholder EN is fine).
- Addresses can stay Georgian on both locales (or transliterate in EN).

---

## 7. Content model (data files)

Implement roughly:

```ts
// branches
{ slug, areaKa, areaEn, addressKa, addressEn?, phone?, email?, image, blurbKa, blurbEn, staffIds[] }

// staff
{ id, branchSlug, nameKa, nameEn, roleKa, roleEn, experienceKa, experienceEn, bioKa, bioEn, photo, serviceIds[] }

// services
{ id, category, nameKa, nameEn, descriptionKa, descriptionEn, status: 'active' | 'coming', priceNote?: 'contact' }
```

Central contact constants: phone, email, facebook, instagram.

Fill with realistic **placeholder** Georgian/English copy — clearly temporary where needed, but not “lorem ipsum” spam in the hero.

---

## 8. Pages — section checklist

### Home

1. Header  
2. Hero — brand + headline + sub + Book / Explore branches  
3. Short brand strip (one sentence + thin rule)  
4. Branches teaser — 4 locations, link into explorer  
5. Services teaser — few categories  
6. CTA band — call + FB (flat, not glowing)  
7. Footer — addresses list, phone, email, socials, lang  

### Branches

1. Intro line  
2. Interactive explorer (mega-menu pattern, full width)  
3. Selected branch staff section  
4. Optional map links (Google Maps URL placeholders per address) — external link only, no heavy map SDK in v1  

### Services

1. Category navigation (left list or horizontal text nav — not pill cloud)  
2. Procedure list  
3. Coming soon block  
4. Price CTA → contact  

### About

1. Brand story placeholders  
2. Values / “Do My Style” one-liner  
3. Link to social proof (FB / IG)  

### Footer (global)

Phone, email, 4 addresses (compact), FB, IG, © DMS Beauty Center

---

## 9. SEO / technical

- Semantic HTML, unique titles/descriptions per page (KA default)
- Open Graph with logo / storefront
- `robots.txt`, sensible `sitemap` if Astro integration is easy
- Accessible focus states (visible, not glow rings)
- Mobile: collapse nav to clean drawer/panel (flat dark or white — match chrome); keep Book reachable
- Performance: optimized images when real assets arrive; placeholders lightweight

---

## 10. Out of scope for v1

- Real booking calendar / payments  
- CMS / admin  
- Blog  
- Live prices  
- Mapbox/Google embedded interactive map product  
- Online shop  

---

## 11. Implementation order (for Sol)

1. Scaffold Astro + TS + folder structure + fonts + CSS variables (mono + magenta/plum accents)  
2. Global layout: header, footer, Book actions, language switch  
3. Data files with 4 branches + sample staff + sample services (placeholders)  
4. Home (editorial hero)  
5. Branches explorer + `/branches/[slug]`  
6. Services + About  
7. Motion polish (restrained)  
8. `npm run build` verify; note DirectAdmin upload steps in README (short, factual)  
9. GitHub: init, `.gitignore`, create repo with `gh`, commit, push (confirm public/private with user if needed)
10. Hand off for real photos, bios, hours, and service text fill

---

## 12. README (short)

Include: install, dev, build, deploy (`dist/` → `public_html`), how to edit `src/data`, contact constants. No fluff.

---

## 13. Success criteria

- Feels like a luxury salon site (Dessange / editorial), not a template or AI demo  
- Brand readable in first viewport without nav  
- All 4 branches reachable with staff breakdown  
- Procedures listed with coming-soon support  
- Book = call + Facebook; email + IG present  
- KA default, EN switch works  
- Static build ready for DirectAdmin  
- Code clean enough to push to GitHub without embarrassment  

---

## 14. Free additions (allowed, keep tasteful)

- Subtle page transition or image crossfade on branch change  
- “Working hours” placeholder fields per branch  
- Google Maps “გზა” / “Directions” external links per address  
- Sticky compact header on scroll (thin, monochrome)  
- 404 page in brand style  

Do **not** add: chat widgets, cookie walls, newsletter popups, fake testimonials carousels, animated gradient meshes, floating WhatsApp blobs unless client asks.
