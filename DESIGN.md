---
name: Brian Bales Portfolio
description: A dark engineering notebook for Brian Bales, AI Engineer.
colors:
  paper: "#0b1016"
  card: "#121922"
  ink: "#e7eef6"
  muted: "#9aabbd"
  rule: "#2a3848"
  green: "#3ee0c4"
  green-deep: "#1bb89f"
  green-wash: "#16332e"
  on-green: "#041410"
  flag: "#f4c534"
  flag-deep: "#e5b320"
typography:
  display:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.6vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.375
  lead:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  app-icon: "22%"
spacing:
  gutter-sm: "20px"
  gutter-md: "32px"
  gutter-lg: "48px"
  cell: "20px"
  section: "64px"
  section-md: "96px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.on-green}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.green-deep}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.green}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.green-wash}"
  button-sm:
    padding: "0 16px"
    height: "44px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  now-marker:
    backgroundColor: "{colors.flag}"
    textColor: "{colors.on-green}"
    typography: "{typography.label}"
    padding: "2px 6px"
  nav-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
    height: "64px"
---

# Design System: Brian Bales Portfolio

## Overview

**Creative North Star: "The Engineering Notebook"**

The site reads like a working engineer's notebook on a dark desk: near-black paper, a faint mint grid, IBM Plex Sans for reading, and IBM Plex Mono for labels, nav, and measurements. Mint is the single signal color. Photographs and project screenshots sit in frames matched to each file's real aspect, so portraits stay 3:4, vertical hobbies stay tall, and logos stay unstretched.

**Key Characteristics:**
- Dark paper, card interiors, and mint for actions, links, and section titles.
- IBM Plex Sans for display and body; IBM Plex Mono for labels, nav, chips, and footer meta.
- Image frames follow the source: cover for photographs and screenshots, contain for logos and icons.
- Hairline rules, square corners, and one modal shadow.

## Colors

A dark engineering palette with mint as the working accent.

### Primary
- **Mint** (#3ee0c4): section titles, links, primary buttons, focus rings, and the hero marker.
- **Deep Mint** (#1bb89f): primary button hover.
- **Mint Wash** (#16332e): secondary hover fill.

### Secondary
- **Flag Yellow** (#f4c534): the hero marker under "production-ready", and the "Now" cell on the current role.

### Neutral
- **Paper** (#0b1016): page ground, sticky nav, modal chrome.
- **Card** (#121922): experience table, skills band, footer, modal panel.
- **Ink** (#e7eef6): headings, names, and primary values.
- **Muted** (#9aabbd): body copy, metadata, inactive nav.
- **Rule** (#2a3848): interior rules, chip borders, photo frames.
- **On Mint** (#041410): type on mint buttons and the "Now" cell.

## Typography

**Display and Body:** IBM Plex Sans, from Google Fonts, with `ui-sans-serif, system-ui, sans-serif`.
**Label and Nav:** IBM Plex Mono, from Google Fonts, with `ui-monospace, SFMono-Regular, monospace`.

### Hierarchy
- **Display** (700, clamp(2.5rem, 5.6vw, 4.5rem) on Home, slightly smaller uppercase on interior pages, line-height 0.96, tracking -0.03em): page h1 and footer contact title.
- **Headline** (700, clamp(1.75rem, 3.6vw, 2.6rem), uppercase): section titles.
- **Title** (700, 1.25 to 2.25rem): role, project, publication, and About titles.
- **Lead** (400, 1.125 to 1.375rem): hero intro and summary.
- **Body** (400, 0.9375 to 1.0625rem): descriptions and bullets in Muted.
- **Label** (IBM Plex Mono 500, 0.72rem, 0.08em, uppercase): field names, nav, chips, and the "Now" cell.

## Layout

Content sits in a 1240px wrap. Home hero splits 7 / 5. About photos sit beside text from 768px and stack on phones. Project feature rows split 7 / 5; secondary rows lead with a thumbnail whose frame matches the source aspect. Sections use 64px padding, 96px from 768px.

## Elevation & Depth

Mostly flat. Hierarchy comes from Paper vs Card and from rules. The Pixloo modal uses `0 24px 60px -20px rgba(0,0,0,0.65)`.

## Shapes

Square corners. App Store icons keep the native 22% radius.

## Components

### Buttons
48px tall (44px small), square, IBM Plex Sans 600.
- **Primary:** Mint fill, On Mint text.
- **Secondary:** transparent, mint border and text.

### Images
- Home portrait: 3:4 frame, `object-cover`, `object-position: center 18%`.
- About basketball and cropped golf: 9:16 cover. Golf uses cover so the 92px letterbox bars clip away.
- About trading cards: native 594×664 cover.
- About sneakers: 8:5 contain on the photo's tan ground.
- Project logos and phone screenshots: contain, with padding when the art needs air.
- Project screenshots: cover in a frame matching the file aspect.

### Navigation
Sticky Paper bar, 64px, mono uppercase links, mint underline on the active item.

### Footer
Card ground, mint `~/contact` label, mint primary email button, both resume downloads.

### Modal
Black backdrop at 70%; Card panel; Paper header. Escape, backdrop click, and focus trap remain.

## Do's and Don'ts

### Do:
- **Do** keep photographs and screenshots in frames that match their real aspect.
- **Do** contain logos, icons, and the tiny GA-SFS thumbnail so they never stretch.
- **Do** use mint for titles, links, and primary actions on the dark ground.

### Don't:
- **Don't** crop a face out of the portrait or letterbox the golf photo.
- **Don't** place a vertical phone screenshot into a wide landscape frame and stretch it.
- **Don't** rewrite factual copy in `site.ts`.
