## Summary

<!-- Briefly describe what this PR changes and why. -->


## Related Issues / Milestone

<!-- Link related issues or milestones (e.g., Closes #12, MVP Release). -->

- Related:

## Type of Change

- [ ] `feat`: New feature or UI enhancement
- [ ] `fix`: Bug fix
- [ ] `refactor`: Code restructuring / Atomic Design splitting without behavior change
- [ ] `perf`: Performance or reactivity caching optimization
- [ ] `security`: Security-by-Design or CI supply-chain hardening
- [ ] `ci`: GitHub Actions workflows, Vercel deployment config, or tooling (Biome, Vite)
- [ ] `docs`: Documentation (`README.md`, `AGENTS.md`, PR template)
- [ ] `test`: Adding or updating Vitest unit tests or Playwright E2E tests

## Affected Layers & Modules

- [ ] `src/types`, `src/statics`, `src/utils` — Domain interfaces (`SecurityAlert`, `SortBy`), alignments, generic helpers
- [ ] `src/stores` & `src/data/mocks` — Pinia setup store (`alerts.ts`), append-only audit history, synthetic mock alerts
- [ ] `src/components/atoms` & `molecules` — Reusable UI primitives (`BaseTypography`, `SeverityChip`, `StatusSelect`, `BaseTable*`, `DetailInformation`, `SelectEntryButton`)
- [ ] `src/components/organisms` & `templates` — Composite UI & store containers (`SocTable`, `AlertDetails`, `OverviewTable`, `DetailPanel`)
- [ ] `src/components/views` & `src/router` — SPA route views (`Home`, `Alert`, `NotFound`) & `vue-router` setup
- [ ] `src/__tests__` & `e2e/` — Vitest unit tests & Playwright E2E suite
- [ ] `.github/` & `vercel.json` / Tooling — GitHub Actions CI pipeline, Vercel SPA rewrites, Biome/TS/Vite config
- [ ] `README.md` / `AGENTS.md` — Portfolio documentation, trade-offs & LLM transparency note

## Breaking Changes & Migration Notes

<!-- Describe any breaking route, store state, or config changes. Leave "None" if not applicable. -->

- None

## Verification & Quality Gates

- [ ] `pnpm lint:check` passes (Biome linter)
- [ ] `pnpm type-check` passes (`vue-tsc --build` with strict TypeScript)
- [ ] `pnpm test:unit --run` passes (Vitest store & domain logic tests)
- [ ] `pnpm test:e2e` passes (Playwright E2E tests)
- [ ] `pnpm build` succeeds cleanly (static Vite production bundle)
- [ ] Tested manually in browser (Overview sorting, Detail triage flow, `/alert/:id` deep-links & `404` fallback)


## Architecture & Security-by-Design Checklist

- [ ] **Modern Vue 3 & Strict TypeScript**: Exclusively `<script setup lang="ts">` (Composition API); zero `any` types
- [ ] **XSS Prevention (OWASP)**: Safe `{{ }}` template interpolation only; no unsanitized `v-html`
- [ ] **No Secrets or Sensitive Storage**: Only synthetic mock telemetry; no `.env` secrets committed and no sensitive SOC data persisted in `localStorage`
- [ ] **CI Supply-Chain Hardening**: All GitHub Actions pinned to immutable 40-character commit SHAs with least-privilege `GITHUB_TOKEN` permissions
- [ ] **Atomic Design Boundaries**: Clean separation between presentational components and Pinia/Router orchestration

## Screenshots / Preview Link (Optional)

<!-- Attach UI screenshots or paste the Vercel Preview Deployment URL. -->