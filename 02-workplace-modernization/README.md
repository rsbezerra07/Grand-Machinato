# Phase 2: Endpoint Management Modernization

Retires legacy WDS/MDT imaging in favor of centralized endpoint lifecycle management using **Microsoft Endpoint Configuration Manager (MECM / SCCM)** backed by **SQL Server 2025**, while introducing initial DevOps quality gates in the repository.

## Planned Scope

- **Domain Controller Modernization:** In-place upgrade of `GM-DC01` from Windows Server 2012 R2 to **Windows Server 2025** for modern security and performance.
- **Centralized Content & Patching (MECM / WSUS):** Deployment of a dedicated Distribution Point (DP) and Software Update Point (**SUP / WSUS**) backed by **SQL Server 2025**.
- **Standardized Packaging (PSADT):** Wrapping enterprise applications with the **PowerShell App Deployment Toolkit (PSADT)** for standardized logging and user installation prompts.
- **OS Upgrade Rings (`Windows 10 → Windows 11 25H2`):** Automated in-place upgrades migrating legacy Windows 10 endpoints to **Windows 11 25H2** using phased task sequences.
- **Repository Quality Gates (CI):** Initial GitHub Actions workflows running `PSScriptAnalyzer` on PowerShell scripts and automated validation checks on web assets.

## Contents

- `infrastructure/` — VM and server JSON specifications.
- `packages/` — Standardized PSADT application packages.
- `scripts/` — Phase-specific deployment, packaging, and upgrade scripts.
- `evidences/` — Validation screenshots.