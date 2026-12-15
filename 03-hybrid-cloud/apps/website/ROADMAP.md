# Grand Machinato Product Roadmap

This roadmap describes future work. None of these backend capabilities are implemented by the corporate website.

## Phase 1 — Machinato Atlas

**Goal:** a narrow, governed enterprise knowledge MVP.

1. Select one knowledge space and approved document set.
2. Add authenticated upload and storage.
3. Extract, chunk, classify, and index content.
4. Implement keyword + vector retrieval and grounded answer generation.
5. Display exact source citations with access checks.
6. Add evaluation datasets, answer/source review, telemetry, deletion, and freshness handling.
7. Complete privacy, security, accessibility, cost, and reliability review.

Exit evidence: authorized users can retrieve relevant sources and review answer grounding within a bounded domain; operational and evaluation data are visible.

## Phase 2 — Machinato Flow

**Goal:** focused forms, requests, approvals, notifications, and status.

- Identity, roles, templates, schema validation, decision history, notification adapters, delegation, audit events, retention, and basic analytics.
- Integrate Atlas for approved policy context only after authorization and citation behavior are tested.

## Phase 3 — Machinato Nexus

**Goal:** observable, authenticated connector and orchestration paths.

- Connector SDK, secrets isolation, authenticated APIs, events, retries, idempotency, dead-letter handling, schedules, logs, metrics, alerts, and replay controls.
- Integrate with Flow only after failure and compensation behavior are defined.

## Future separation

Document, but do not configure, these conceptual domains:

- `www.grandmachinato.example` — corporate website
- `atlas.grandmachinato.example` — Atlas
- `flow.grandmachinato.example` — Flow
- `nexus.grandmachinato.example` — Nexus
