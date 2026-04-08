# Blocker Report

## 1) Backend route source unavailable in repo
- Expected backend route files under `app/api/**` are not present in this repository.
- Impact: required discovery step "inspect all route files" cannot be completed directly.
- Mitigation: endpoint registry was produced from the explicit endpoint contract in the brief.
- Smallest backend change (optional): expose OpenAPI/JSON schema artifact or shared route contract package for strict code generation.

## 2) Package installation policy prevents adding required libraries
- `npm install` fails with `403 Forbidden` for required dependencies (TanStack Query, Zustand, Zod, Expo camera/file/share modules).
- Impact: full dependency-compliant implementation is blocked in this environment.
- Mitigation: implemented dependency-light architecture with native fetch + context + typed registry.
- Smallest infra change: allow installing approved dependencies or commit lockfile with pre-vendored packages.

## 3) Cookie behavior may require native cookie manager for production hardening
- Current bridge uses header-based cookie jar.
- Impact: some auth setups with HttpOnly + strict platform cookie handling may require native cookie APIs.
- Smallest backend-safe adapter: add `@react-native-cookies/cookies` and persist session cookies per domain.
