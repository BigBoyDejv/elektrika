# DESIGN.md — EL-Mik elektro s.r.o. (Architectural & Engineering Design System)

This document encodes the permanent design constraints derived from **Tiers 1–5 (Prompts 1–20)** so every component in the codebase adheres to the same industrial engineering standard.

---

## Tier 1 — Evidence, Specificity & CTA Intent
1. **No Unsubstantiated Superlatives:** Every claim is backed by a concrete technical parameter, standard, or scope (`STN 33 2000-6`, `STN EN 61439-1/2`, `STN EN 62305`, `Vyhláška MPSVaR SR č. 508/2009 Z. z. §21–§24`, cross-sections `Cu/Al do 240 mm²`, protection `IP54/IP65`, fire integrity `E30/E90`, measurement loops `4–20 mA / 0–10 V`).
2. **Zero Buzzwords:** Banned words: *"komplexné riešenia"*, *"transformovať"*, *"revolučný"*, *"bezproblémový"*, *"100% garancia"*. Name the physical work performed.
3. **Differentiated CTA Labels by Reader State:**
   - **Header (Global utility):** `Dopyt & Obhliadka`
   - **Hero Primary (Arrived with project):** `Poslať projekt na nacenenie`
   - **Hero Secondary (Exploring capability):** `Prehľad 9 odborných prác`
   - **About Section (Mid-evaluation):** `Technický súpis realizácií`
   - **Service Item (Specific intent):** `Dopytovať túto prácu →`
   - **Demand Form Submit (Convinced - dynamic):** `Vyžiadať kalkuláciu a termín` (for project quotes) / `Odoslať kontakt na spoluprácu` (for electrician recruitment)
   - **Quick Contact Widget (Field / Mobile urgency):** `Zavolať: Marián Miklas` & `Rýchla správa / Dopyt`

---

## Tier 2 — Structure, Asymmetry & Vertical Rhythm
1. **Break the Centred Column:** Use purposeful asymmetric splits (`5:7` and `4:8` with sticky architectural headers, off-center technical ledger sidebars, and numbered specification rows `01`–`05`).
2. **Kill the Three-Card Reflex (Ranked Service Architecture):**
   - **Tier A (2 Flagship Revenue Drivers):** 6-column wide split cards with full technical specification tags (`Priemyselné a domové elektroinštalácie`, `Výroba a montáž rozvádzačov STN EN 61439`).
   - **Tier B (3 Core Field Services):** 4-column structured cards (`Revízie OPaOS do 1000 V`, `Káblové trasy OBO Bettermann`, `Ťahanie a zapájanie silových káblov`).
   - **Tier C (4 Specialist Engineering Sub-services):** Compact 2x2 high-density technical specification matrix without redundant stock photos (`MaR / HVAC`, `Senzory Pt100 & 4-20mA`, `Pripájanie CNC strojov`, `Bleskozvody LPS & IP CCTV`).
3. **Vertical Rhythm Scale:**
   - Primary narrative sections (`Hero`, `Services`, `Projects`, `Career/Demand`): `py-20 lg:py-28` (`5rem` / `7rem`).
   - Tightly coupled technical ledger sections (`Brands + Component Matrix`, `Regional Dispatch`): `py-12 lg:py-16` (`3rem` / `4rem`).
4. **Section Transitions:** Every section transition carries a monospace architectural index bar (`[01 / TECHNICKÝ PROFIL]`, `[02 / ROZSAH PRÁC]`, etc.) and distinct surface contrast.

---

## Tier 3 — Typography
1. **Font Pairing (Excludes Inter, Roboto, Open Sans):**
   - **Heading Face:** `'Space Grotesk'` — geometric industrial precision.
   - **Body Face:** `'Plus Jakarta Sans'` — high x-height, clean technical legibility.
   - **Monospace Face:** `'JetBrains Mono'` — used for STN norms, IČO, electrical ratings (`400 A`, `1000 V`, `240 mm²`), distances (`km`), and phone numbers.
2. **7-Step Type Scale (1.25 Major Third / 1.333 ratio from 16px base):**
   - `step-xs`: `0.78rem` (`12.5px`) | `lh: 1.45` | `ls: 0.04em`
   - `step-sm`: `0.888rem` (`14.2px`) | `lh: 1.55` | `ls: 0.01em`
   - `step-base`: `1rem` (`16px`) | `lh: 1.65` | `ls: 0em`
   - `step-md`: `1.25rem` (`20px`) | `lh: 1.4` | `ls: -0.01em`
   - `step-lg`: `1.563rem` (`25px`) | `lh: 1.28` | `ls: -0.018em`
   - `step-xl`: `2.369rem` (`37.9px`) | `lh: 1.14` | `ls: -0.028em`
   - `step-2xl`: `3.157rem` (`50.5px`) | `lh: 1.06` | `ls: -0.035em`
3. **Zero Gradient Headlines:** Distinction comes from weight contrast, solid safety-amber accent marks, and monospace technical prefixes.

---

## Tier 4 — Colour & 3-Level Elevation System
1. **No Gradient Background Fills:** All backgrounds use solid architectural tokens.
2. **Semantic Colour Jobs:**
   - **Primary Action:** Safety Amber `#F59E0B` (Hover `#D97706`) with `#0B0F17` text (10.4:1 contrast, WCAG AAA).
   - **High-Voltage / Brand Marker:** Technical Crimson `#C92A2A` (Light mode) / `#E03131` (Dark mode) — strictly for section index markers, voltage warnings, and verified checkmarks.
   - **Success / Certified Status:** Emerald `#10B981` — strictly for STN compliance indicators, GDPR lock, and form submission confirmation.
   - **Dark Mode Surface Hierarchy (No `#000000`):** Base Canvas `#0B0F17` -> Elevated Surface `#131B2E` -> Interactive Hover Surface `#1A243B` -> Border `#263248` -> Primary Text `#F1F5F9` -> Muted Text `#94A3B8`.
3. **3-Level Elevation System:**
   - `elevation-0` (Flat): Stat cells, Tier-C technical matrix, brand specification rows, regional table cells (`shadow-none`, separated by `1px` structural borders).
   - `elevation-1` (Raised Card): Tier-A and Tier-B service cards, reference items, contact cards (`0 2px 6px -1px rgba(11, 15, 23, 0.07), 0 1px 2px -1px rgba(11, 15, 23, 0.04)`).
   - `elevation-2` (Floating Overlay): Fixed Header, technical qualification stamp card, Demand Form container, Floating Quick Contact menu (`0 18px 36px -8px rgba(11, 15, 23, 0.28)`).

---

## Tier 5 — State Completeness & Anti-Generic Verification
1. **Interactive State Completeness:** All interactive controls define `default`, `hover`, `focus-visible` (`ring-2 ring-amber-500 ring-offset-2`), `active` (`scale-[0.98]`), `disabled`, `loading`, and `error` states.
2. **Anti-Generic Engineering Details:**
   - Component Brand Matrix pairs each manufacturer with its exact electrical application.
   - Regional section shows distance in `km` from Spišská Belá (`059 01`), travel time, and local scope.
   - Form includes real validation, empty/error states, and dynamic submit intent.
