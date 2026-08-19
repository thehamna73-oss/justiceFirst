# JusticeFirst Legal Advocates & Law Firm Web Portal

> **Web Development Capstone - Module 1 Final Project & Assignments**  
> **Student Name:** Hamna Imtiaz  
> **Topic:** Legal & Professional Project — *JusticeFirst Legal Advocates & Law Firm*

---

## 🏛️ Project Overview & Scope
**JusticeFirst Legal Advocates & Law Firm** is an authoritative, premium, multi-page legal services web application engineered with semantic HTML5, modern CSS3 (Flexbox & CSS Grid with luxury midnight navy and champagne gold palettes), and interactive vanilla JavaScript.

The platform provides:
- Comprehensive practice area directories with dynamic filtering.
- Partner and associate attorney profiles featuring Ivy League credentials and bar admissions.
- Settlement track record ledger featuring animated statistical counters ($350M+ won, 98.7% success rate).
- Free confidential case evaluation multi-step wizard with real-time validation, dynamic time slot picker, encrypted file upload simulation, and confirmation reference generation.
- Searchable legal guides and interactive accordion FAQs.
- 24/7 Rapid response hotline and dark/light luxury theme toggling.

---

## 📁 Clean Directory & File Structure

```
d:/Web development/project/
├── index.html                  # Authoritative homepage with hero, ticker, stats, and testimonials
├── practice-areas.html         # Specialized practice areas directory with category filtering
├── attorneys.html              # Senior partner & counsel directory with bar admissions & booking
├── case-results.html           # Settlement ledger, animated counter metrics, and verdict highlights
├── consultation.html           # 4-step confidential case evaluation wizard & appointment scheduler
├── legal-guides.html           # Legal whitepapers, articles, and searchable interactive FAQs
├── css/
│   ├── style.css              # Core design tokens, typography, glassmorphic cards, header & footer
│   ├── animations.css         # Golden scales preloader, scroll reveals, ticker & button shimmer
│   └── responsive.css         # Mobile (370px+), tablet, laptop, and 4K desktop media queries
├── js/
│   ├── main.js                # Preloader, sticky header, mobile drawer, theme toggle, toast engine
│   ├── case-results.js        # IntersectionObserver animated counters, category filtering & FAQ logic
│   └── consultation.js        # Multi-step wizard validation, slot selector, encrypted reference generator
└── README.md                  # Detailed documentation, features, and submission metadata
```

---

## 💎 Mandatory Technical & Design Implementations

| Requirement | Implementation Detail |
| :--- | :--- |
| **HTML5 Semantic Structure** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` throughout all 6 pages with accessible ARIA attributes and unique IDs. |
| **Modern CSS3 Styling** | Custom CSS variables (`--bg-primary`, `--accent-gold`, `--text-primary`), Flexbox, CSS Grid, glassmorphism cards, and luxury HSL/hex palettes. |
| **Responsive Grid System** | Mobile-first architecture tested across 375px (mobile), 768px (tablet), 1024px (laptop), and 1440px+ (desktop). |
| **JavaScript Interactivity** | Multi-step wizard, interactive filtering tabs, dynamic counters, mobile navigation drawer, theme switch, and toast notifications. |
| **CSS Keyframes & Transitions**| Animated golden scales preloader, continuous ticker scroll, card elevation lifts, and button shimmer sweeps. |
| **Loading Screen Preloader** | Dedicated preloader animation with SVG scales of justice that fades out smoothly once DOM assets are ready. |
| **Legal UI/UX Quality** | Google Fonts (`Cinzel`, `Playfair Display`, `Plus Jakarta Sans`), FontAwesome 6 icons, and high-contrast color balance. |

---

## 🚀 How to Run Locally

1. Open the project folder in VS Code or your preferred editor:
   ```bash
   cd "d:/Web development/project"
   ```
2. Open `index.html` in any modern web browser or start a live server:
   ```bash
   # Using Python 3 built-in HTTP server:
   python -m http.server 8000
   
   # Or using Node.js npx serve:
   npx serve .
   ```
3. Navigate to `http://localhost:8000` to interact with all pages and workflows.

---

## ⚖️ Core Pages & Navigation Map

1. **Homepage (`index.html`)**: Features live ticker, hero assessment card, settlement metrics counter, practice area overview, attorney spotlight, client testimonials, and legal CTA.
2. **Practice Areas (`practice-areas.html`)**: Categorized into Personal Injury, Corporate Law, Criminal Defense, Family/Estates, Intellectual Property, and Real Estate.
3. **Our Attorneys (`attorneys.html`)**: Comprehensive partner biographies, credentials (Harvard/Yale/Columbia/Stanford), and direct consultation booking.
4. **Case Results (`case-results.html`)**: Filterable outcomes with settlement values ($45M, $22.4M, $16.8M, etc.) and court jurisdictions.
5. **Free Consultation (`consultation.html`)**: 4-Step wizard (Legal Category -> Incident Facts -> Damages & Preferred Attorney -> Contact & Time Slot).
6. **Legal Guides & FAQ (`legal-guides.html`)**: Searchable legal articles and interactive collapsible FAQ accordion.

---

*Developed for the Web Development Capstone - Module 1 Assignment.*
