
# Horizon UI Landing – Next.js 15

Modern SaaS landing page inspired by Horizon UI, built with a scalable architecture and production-oriented decisions.

---

##  Overview

This project is a pixel-accurate SaaS landing page that focuses on:

- Clean component architecture
- Performance-aware rendering (Next.js App Router)
- Reusable UI patterns
- Maintainable styling with Tailwind CSS
- Real-world layout decisions (not just static UI)

---

##  Tech Stack

- Framework: Next.js 15 (App Router)
- Language: TypeScript (strict mode)
- Styling: Tailwind CSS v3
- State Management: Zustand (prepared for dashboard phase)
- Forms & Validation: React Hook Form + Zod (planned)
- Charts: Recharts (planned)
- Drag & Drop: dnd-kit (planned)

---

##  Project Structure

bash src/ │ ├── app/                  # App Router (pages, layout) │   ├── layout.tsx │   └── page.tsx │ ├── widgets/              # Feature-based sections (Landing) │   └── landing/ │       └── ui/ │           ├── navbar.tsx │           ├── hero.tsx │           ├── dashboard-preview.tsx │           ├── brands.tsx │           ├── templates.tsx │           ├── ecosystem.tsx │           ├── cta-section.tsx │           ├── components-section.tsx │           ├── theme-section.tsx │           ├── numbers-section.tsx │           ├── community.tsx │           ├── footer.tsx │           └── copyright.tsx │ ├── shared/               # Reusable UI (design system layer) │   └── ui/ │       └── button.tsx │ ├── public/ │   ├── images/ │   └── icons/ 

###  Architecture Decision

We used a feature-sliced approach:
- widgets/landing → isolated UI sections
- shared/ui → reusable primitives (Button, etc.)

This improves:
- scalability
- separation of concerns
- reusability across future dashboard pages

---

##  Sections Implemented

- Navbar + Hero
- Dashboard Preview (image overlay layout)
- Brands (social proof)
- Templates Grid
- Ecosystem Cards
- CTA Section (split layout)
- Components Showcase
- Theme Customization (complex positioning)
- Numbers / Metrics
- Community CTA
- Footer

Each section is:
- responsive
- isolated
- reusable

---

##  Design System

### Colors (Tailwind Extended)

ts brand: {   500: "#4318ff",   600: "#3a16d9", }  navy: {   800: "#111c44",   900: "#0b1437", } 

### Typography
- Font: DM Sans
- Clear hierarchy:
  - H1 → Hero
  - H2 → Sections
  - Small text → metadata

---

##  Getting Started

bash # install dependencies npm install  # run dev server npm run dev 

Open:
http://localhost:3000

---

##  Assets

All images/icons are stored in:

bash public/images/ public/icons/ 

> Note: Images are optimized using Next.js <Image />

---

##  Responsiveness

Breakpoints handled via Tailwind:

- sm → mobile
- md → tablet
- lg → desktop

Patterns used:
- flex-col → lg:flex-row
- grid-cols-1 → lg:grid-cols-3
- conditional rendering for complex layouts

---

##  Performance Considerations

- Next.js Image optimization
- Minimal client components ("use client" only when needed)
- Avoid unnecessary re-renders
- Lightweight components (no over-engineering)

---

##  Engineering Decisions

### Why not over-reuse components?
To avoid premature abstraction and keep the codebase simple early.

### Why Tailwind?
- Faster iteration
- Consistent design tokens
- No CSS fragmentation

### Why feature-based structure?
Prepares the project for:
- scaling into a full SaaS dashboard
- team collaboration

---

##  Future Work

- Kanban Board (dnd-kit)
- Dashboard Analytics (Recharts)
- API layer (Mock API + Route Handlers)
- Authentication flow
- Dark mode support

---

## 👨 Author

Built as a frontend engineering challenge with focus on:
- UI accuracy
- code quality
- scalability

---

##  Notes

This project is not just UI replication—  
it reflects real frontend engineering decisions in structure, performance, and maintainabil