# Fuel – Natural Fresh Juice | Future Interns Task 1 (2026)

**Prompt Engineering Task 1 (2026) – AI Website Copy Generator for Local Businesses**

A structured prompt engineering project and responsive fruit-themed website built for **Fuel – Natural Fresh Juice**, a real local fresh juice shop located on Big Bazaar Street in Kumbakonam, Tamil Nadu.

---

## Business Snapshot

- **Brand:** Fuel – Natural Fresh Juice
- **Tagline:** Refuel Your Energy
- **Local Identity:** Namma Kumbakonam
- **Address:** 188, Big Bazaar St, Valayapettai Agraharam, Kumbakonam, Tamil Nadu 612001.
- **Phone:** [088259 77467](tel:08825977467)

> All business details, menu items, and pricing are strictly verified from client input and the shop's physical menu board. No unverified claims, hours, or reviews were invented.

---

## Repository Structure

```text
FUTURE_PE_01/
├── README.md                          # Project overview, prompt workflow & documentation
├── business-profile.md                # Verified client profile & menu inventory
├── prompts/                           # Structured prompt engineering specifications
│   ├── 01-homepage-prompt.md          # Complete homepage design & content prompt
│   ├── 02-services-menu-prompt.md     # Services & menu generation prompt
│   ├── 03-cta-prompt.md               # Call-to-action generation prompt
│   └── 04-tone-adaptation-prompt.md   # Brand voice & tone adaptation prompt
├── generated-content/                 # AI-generated copy outputs aligned to each prompt
│   ├── homepage-copy.md               # Homepage copy & visual asset specification
│   ├── services-and-menu.md           # Full categorized menu with verified pricing
│   ├── cta-copy.md                    # Action-oriented CTAs & microcopy
│   └── tone-adaptation.md             # Hero vs. About page tone comparison & copy
├── website/                           # Responsive website built from the prompts
│   ├── index.html                     # Homepage (Prompt 01 + Prompt 03)
│   ├── menu.html                      # Interactive Menu page (Prompt 02)
│   ├── about.html                     # Brand Story page (Prompt 04)
│   ├── css/style.css                  # Fruit-inspired theme, animations & responsive CSS
│   └── js/main.js                     # Fruit menu panel toggle & menu category filters
└── screenshots/                       # Verified desktop, tablet & mobile captures
    ├── 01-homepage-desktop.png
    ├── 02-homepage-menu-open.png
    ├── 03-homepage-mobile.png
    ├── 04-homepage-tablet.png
    ├── 05-menu-page.png
    └── 06-about-page.png
```

---

## Prompt Engineering Workflow

| Stage | Prompt File | Generated Output | Website Implementation |
|---|---|---|---|
| **1. Homepage Architecture** | [`prompts/01-homepage-prompt.md`](prompts/01-homepage-prompt.md) | [`generated-content/homepage-copy.md`](generated-content/homepage-copy.md) | [`website/index.html`](website/index.html), [`website/css/style.css`](website/css/style.css) |
| **2. Services & Menu** | [`prompts/02-services-menu-prompt.md`](prompts/02-services-menu-prompt.md) | [`generated-content/services-and-menu.md`](generated-content/services-and-menu.md) | [`website/menu.html`](website/menu.html) |
| **3. Calls-to-Action** | [`prompts/03-cta-prompt.md`](prompts/03-cta-prompt.md) | [`generated-content/cta-copy.md`](generated-content/cta-copy.md) | Hero CTAs, Maps link & clickable `tel:` link |
| **4. Tone Adaptation** | [`prompts/04-tone-adaptation-prompt.md`](prompts/04-tone-adaptation-prompt.md) | [`generated-content/tone-adaptation.md`](generated-content/tone-adaptation.md) | [`website/about.html`](website/about.html) |

---

## Key Homepage Features Implemented

- **Fruit-Inspired Visual Theme:** Balanced palette of watermelon red, mango yellow, orange, lime green, and natural cream.
- **6 Animated Chopped Fruit Illustrations:** Custom inline SVG watermelon, orange, kiwi, pineapple, muskmelon, and mango illustrations gently floating around the viewport without obstructing text, respecting `prefers-reduced-motion`.
- **Main Branding & Local Identity:** Bold expressive **FUEL** wordmark with juice-splash flourish, **NATURAL FRESH JUICE** descriptor, **REFUEL YOUR ENERGY** gradient tagline, and a distinct **NAMMA KUMBAKONAM** badge row.
- **Fruit-Shaped Menu Button:** Interactive citrus-shaped trigger opening a clean navigation panel (`Home`, `Menu`, `About`, `Contact`) with Escape-key and click-outside support.
- **Pineapple Location & Muskmelon Contact:** Distinct bottom cards pairing a pineapple-shaped location marker (`188, Big Bazaar St, Valayapettai Agraharam, Kumbakonam, Tamil Nadu 612001.`) and a muskmelon-themed clickable telephone link ([`088259 77467`](tel:08825977467)).

---

## Preview Locally

Open [`website/index.html`](website/index.html) directly in a browser, or serve the `website/` folder with any static server:

```bash
python -m http.server 8080 --directory website
```

Then visit `http://localhost:8080`.

---

## Screenshots

### Desktop Homepage & Fruit Navigation Menu
![Desktop Homepage](screenshots/01-homepage-desktop.png)
![Fruit Menu Panel Open](screenshots/02-homepage-menu-open.png)

### Responsive Tablet & Mobile Views
![Tablet Homepage](screenshots/04-homepage-tablet.png)
![Mobile Homepage](screenshots/03-homepage-mobile.png)

### Prompt-Driven Menu & About Pages
![Fuel Menu Page](screenshots/05-menu-page.png)
![About Fuel Page](screenshots/06-about-page.png)
