# Project memory

## Product intent & audience

- **MedsSeva** — an online pharmacy / healthcare storefront for Indian customers (Nagpur area focus).
- Core flows: browse & buy medicines, prescription-required products, healthcare services (lab tests, doctor consultation, therapy, blood bank), medical devices, and a mental wellness section with an interactive quiz.
- Registration supports three roles: Customer, Pharmacy, Rider — customer flow is the primary experience.
- Entire app runs in **mock mode**: no real backend, payments, OTP, or email verification. Must never claim real backend features.
- Built for eventual handoff to a real Node.js backend; service interfaces must stay consistent.
- A **product brochure (PDF) acts as the source of truth** for offerings, messaging, and promo details; app was audited against it.

## Brand personality & voice

- Trustworthy, caring, professional healthcare tone with friendly, helpful microcopy.
- Emphasis on trust signals: verified pharmacies, ratings, delivery times ("30–60 minutes"), support sections.
- Clearly labels simulated features (tracking, payments) rather than pretending they're real.
- Key brochure taglines: "Healthcare at your doorstep," "20% off first order," "free delivery above ₹199."

## Visual design & UX direction

- Design system defined in `tailwind.config` + global styles; reusable UI primitives in `src/components` (accessed via `@/` alias).
- Layout patterns: landing gateway page → storefront homepage with hero, promo banners, service cards, category grid, "Available Near You" pharmacy section, brand showcase, medical devices, mental wellness banner, support section.
- Component patterns: slide-in cart drawer with free-delivery progress and prescription prompt, two-column auth modal with one-tap demo accounts (password `demo1234`), visual order-tracking timeline, responsive header with live search suggestions and mobile nav.
- Product images are placeholder-styled (no real photography yet); service pages show packages with "coming soon" booking buttons.
- Mobile-first intentional layouts — not shrunk desktop versions; no horizontal overflow; touch-friendly controls. Brochure shows a compact mobile bottom nav (app currently uses a mobile menu instead).

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), React Router DOM, Zustand for cart/auth state, React Hook Form + Zod for validation, Tailwind, lucide-react icons. Avoid extra UI dependencies.
- Centralized route constants under `/constants/routes`; routes include public (products, services, wellness) and protected (checkout, orders, profile).
- Architecture: mock data files separate from components; async service layer (`authService`, `productService`, `categoryService`, `cartService`, `orderService`) with simulated delays, no network requests in mock mode.
- State persisted in localStorage: cart and auth session survive refresh; orders saved with mock IDs (format `MSV-2026-001`).
- Prescription upload validates JPG/PNG/PDF, 2 MB limit, with preview. Payment: COD / UPI-on-delivery as selectable mock options only.
- Mock order statuses: Order Placed → Pharmacy Confirmed → Preparing Order → Out for Delivery → Delivered.
- Lazy-loaded route-level pages; 55 mock products seeded; loading skeletons, empty states, error states required.
- Quality bar: reusable components first, no dead-looking buttons, no placeholder-only interactions, no `require` in Vite code (fixed bug in ProtectedRoute).
- **Brochure audit (current build passes typecheck/build) found misalignments to fix:** app shows 10% first-order discount (brochure: 20%); free-delivery threshold ₹499 (brochure: ₹199); missing brochure categories — Fever, Cold & Cough, Allergy, Antibiotics, Homeopathy, SOS, Pollution Care, Sprays & Gels; "Therapy" should be "Physio Therapy"; missing device types — spirometers, oxygen concentrators, infusion pumps, patient monitors; WhatsApp/phone values are intentional placeholders pending real contact details.

## Open questions & assumptions

- INR pricing assumed (₹); demo accounts use password `demo1234`.
- Assumed single-city (Nagpur) delivery context based on mock pharmacy data.
- Whether pharmacy/rider roles need dedicated dashboards post-login is undecided.
- Backend API shape for future integration is undefined — services must abstract this.
- Real contact details (WhatsApp/phone) not provided — placeholders remain.
- Whether brochure discount/delivery values should be centralized as constants for easy tuning is unresolved.