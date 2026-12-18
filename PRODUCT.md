# Product

<!-- impeccable:product-schema 1 -->

> Inferred from the repository and the redesign brief (no interview round was available in this session). Confirm or correct any line.

## Platform

web

## Users

- **Primary:** hiring managers, engineering leads, and recruiters evaluating Brian Bales for AI engineering and software engineering roles. They usually arrive from LinkedIn, a resume, or a referral, skim on a laptop between other tasks, or on a phone after tapping a link. Their job: decide quickly whether Brian's experience, shipped work, and skills fit a role, then grab a resume or reach out.
- **Secondary:** collaborators and peers checking his projects, App Store apps, repos, and research.

## Product Purpose

A personal portfolio for Brian Bales, AI Engineer at SERVPRO in Los Angeles, CA, with a software engineering background. It presents his professional summary, education, work history, skills, certification, projects (including two live iOS apps), publications, and personal interests. Success means a visitor understands who he is and what he has built within a minute, and can download a resume, open a repo or App Store listing, or email him without hunting.

## Positioning

An engineer who ships across the stack and into production: internal production tools at FOX, enterprise workflow logic at Highstreet, AI model evaluation at Handshake AI, a current AI Engineer role at SERVPRO, two self-built Flutter apps live on the App Store (Dreamcatcher, Pixloo.AI), and a peer-reviewed IEEE paper from his M.S. research (GA-SFS). Bilingual in English and Spanish.

## Operating Context

- Visitors compare this site with resumes, LinkedIn, GitHub, and App Store listings.
- Resume PDFs (1-page and 2-page) are primary takeaways.
- Content is edited in one file: `site/src/content/site.ts`.

## Capabilities and Constraints

- React + Vite + Tailwind single-page app with React Router routes: `/`, `/projects`, `/publications`, `/about`.
- Factual copy in `site.ts` was recently updated from LinkedIn and is authoritative; do not rewrite it or add claims.
- Must keep: 1-page and 2-page resume downloads, Dreamcatcher App Store link and sheep logo, Pixloo download modal with its App Store link, all repo links, project images, publication PDFs, About hobby content and photos.
- SERVPRO role has only a one-line description; do not invent details, metrics, or new jobs.

## Brand Commitments

- Name: Brian Bales. Title: AI Engineer.
- Real portrait (`site/public/portrait.png`) and real personal photos on the About page.
- Voice: plain, first-person, a little playful on the About page (golf lesson joke, Lakers fandom).

## Evidence on Hand

- Portrait: `site/public/portrait.png`
- Project thumbnails and previews: `site/public/*.png|svg` (Dreamcatcher sheep logo, Pixloo icon and multi-phone preview, portfolio screenshot, school project screenshots, IEEE Xplore thumb)
- Credential image: `site/public/ai-associate.png` (Salesforce Certified AI Associate, Nov 2024)
- Papers: `site/public/ieee-publication.pdf`, `site/public/thesis.pdf`
- About photos: basketball, golf, trading cards, sneakers
- No testimonials, client logos, or usage metrics beyond what `site.ts` states (e.g. IEEE "124+" downloads). Do not fabricate any.

## Product Principles

1. The work and the person lead; chrome recedes.
2. Every fact on the page comes from `site.ts`; layout may change, claims may not.
3. The resume is always one click away.
4. Readable on a phone from a LinkedIn tap, not only on a wide desktop.

## Accessibility & Inclusion

Target WCAG 2.2 AA: text contrast, keyboard navigation with visible focus, labeled controls, reduced-motion support.
