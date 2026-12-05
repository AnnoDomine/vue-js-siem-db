# SOC Alert Triage Dashboard (Vue 3 Showcase)

> [!NOTE]
> **Demo Application & Mock Data:** This project is a portfolio demonstration app. All displayed security alerts, IP addresses, hosts, and triage events are **100% synthetic mock data** (`src/data/mocks/mockAlerts.ts`) — no live SIEM backend or real network telemetry is connected.

🔗 **Live Demo:** [https://vue-js-siem-db.vercel.app](https://vue-js-siem-db.vercel.app)

A lightweight **SIEM / SOC Alert Triage Dashboard** built to demonstrate clean architecture, strict TypeScript, CI/CD automation, and idiomatic **Vue 3 (Composition API)** coming from a senior React/TypeScript background.

---

## ✨ Key Architectural Highlights

* **Append-Only Audit Trail (SIEM Immutability):** Updating an alert's status never mutates historical security logs in place. Instead, a new revision entry is appended referencing its predecessors (`history`), while historical entries are automatically locked against further modification.
* **Atomic Design Structure:** Strict, maintainable component hierarchy (`atoms` → `molecules` → `organisms` → `templates` → `views`) separating pure presentation from Pinia store orchestration.
* **Shareable Deep-Links (`vue-router`):** Every alert is directly addressable via `/alert/:id` (including automatic URL updates when a triage action creates a successor alert, plus custom `404` handling).
* **Parallel CI Pipeline (GitHub Actions):** Automated quality gates running **Linting**, **Type-Checking**, **Unit Tests**, and **Playwright E2E Tests** in parallel jobs with downloadable test reports and a consolidated pipeline summary.

---

## ⚖️ Production Trade-offs (Intentional Scope)

To mirror real-world SaaS & security engineering practices rather than artificial frontend demos, the following boundaries were chosen deliberately:

1. **Server-Side Querying over Client Filtering:** Search, multi-field filtering, and pagination are intentionally omitted on the client. In production SIEM environments dealing with high-volume log streams, querying and pagination belong strictly to the backend API — client-side column sorting is included purely for UI demonstration.
2. **No `localStorage` Persistence (Security-by-Design):** Alert telemetry is intentionally kept in-memory (Pinia) rather than persisted in `localStorage`. In production, sensitive SOC data is fetched from authenticated backend endpoints and should not remain exposed in browser storage.

---

## 🛠️ Tech Stack

* **Framework:** Vue 3 (`<script setup lang="ts">`) & Vite
* **State & Routing:** Pinia (Setup Stores) & Vue Router
* **Styling:** Tailwind CSS v4
* **Quality & CI/CD:** TypeScript (strict), Biome, Vitest (Unit Tests), Playwright (E2E) & GitHub Actions (SHA-pinned Actions for supply-chain security)

---

## 🚀 Local Setup

```bash
cd siem-dashboard
pnpm install

# Start dev server
pnpm dev

# Lint & Type-Check
pnpm lint:check
pnpm type-check

# Run unit & E2E tests
pnpm test:unit --run
pnpm test:e2e

# Production build
pnpm build
```

---

## 🤖 AI / LLM Transparency Note

In the spirit of engineering transparency, this project was developed using an AI assistant strictly governed by the repository's **[AGENTS.md](./AGENTS.md)** (*Human-in-the-Lead / CoPilot* policy — no autonomous multi-file code dumps or unrequested source edits).

As an experienced React & TypeScript engineer learning Vue 3, I used the LLM primarily as an interactive **React-to-Vue sparring partner and code reviewer**, while designing the architecture and writing the application logic myself:

| Area | Authorship & Responsibility |
| :--- | :--- |
| **Developer (Dominic)** | • **Architecture & Design Decisions:** Atomic Design hierarchy (`atoms` → `views`), Presenter/Template split, intentional backend/security scope trade-offs, and CI supply-chain hardening (40-char commit SHA pinning).<br>• **Core State & Domain Logic:** Designed and implemented the Pinia setup store (`alerts.ts`), including the append-only SIEM audit trail (`history` locking), sorting utilities (`sortArray.ts`), and selection handling.<br>• **UI Components & Styling:** Wrote and styled the Vue SFCs (`BaseTypography`, `StatusSelect`, `BaseTable*`, `DetailInformation`, `SocTable`, `AlertDetails`, `OverviewTable`, `DetailPanel`, router views) and the dark SOC theme.<br>• **Testing & Deployment:** Authored the Vitest unit test scenarios (`alerts.spec.ts`), updated the Playwright smoke test (`vue.spec.ts`), and configured the Vercel deployment. |
| **LLM CoPilot** | • **Generated Boilerplate & Docs:** Provided the initial 4-entry `MOCK_ALERTS` seed data, the first 25-line starter atom (`SeverityChip.vue`) to introduce `<script setup>`, the YAML template for `.github/workflows/ci.yml` / `vercel.json`, and drafted this `README.md` (including this transparency section).<br>• **React → Vue Mentoring & Reviews:** Explained Vue 3 / Pinia idioms by mapping them to React equivalents (`ref`/`computed`, `storeToRefs`, `<slot />`, `useRoute`/`watch`/`onUnmounted`) and performed targeted code reviews to catch framework-specific pitfalls (e.g., Vitest matcher assertions, `v-show` on multi-root fragments, and Biome + Volar editor configuration). |

