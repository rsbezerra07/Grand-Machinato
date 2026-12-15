# Phase 3: Hybrid Cloud, IaC & Product Launch

Transitions `machinato.corp` into multi-cloud operations (**Microsoft Azure + AWS**), combining modern Microsoft endpoint governance with **Terraform**, **Ansible**, and **GitHub Actions OIDC**.

## Planned Scope

- **Hybrid Identity, Co-Management & Autopilot:** Synchronizes local AD DS to **Microsoft Entra ID** via Entra Cloud Sync, bridges MECM and **Microsoft Intune** for Co-Management, and provisions cloud-native devices through **Windows Autopilot**.
- **Zero-Trust Endpoint Security:** Deploys **Microsoft Defender for Endpoint** and **Microsoft Defender for Identity** for compliance enforcement, threat detection, and lateral movement prevention.
- **Hybrid Application Deployment (`.intunewin`):** Packages and deploys Win32 applications via Microsoft Intune to co-managed and cloud-native endpoints.
- **Intune Windows Update Rings (`25H2 → 26H2+`):** Configures phased Windows Update for Business rings in Intune to manage feature upgrades from **Windows 11 25H2 to 26H2** and subsequent builds.
- **Legacy Web Compatibility:** Uses **Microsoft Admin Center Edge Administration** to enforce IE Mode policies for legacy intranet portals.
- **Hybrid Server Governance (Azure Arc):** Onboards local servers to **Azure Arc** for unified **Azure Policy**, RBAC, and automated patching via **Azure Update Manager**.
- **Modernized Cloud Applications (Azure):** Provisions containerized/PaaS deployments via Terraform for the corporate e-commerce platform (**WordPress**) and ITSM system (**GLPI**) while keeping cloud spend controlled.
- **Corporate Website on AWS (`apps/website/`):** Deploys the Vite + React + TypeScript website to a private **Amazon S3** bucket behind **Amazon CloudFront (OAC)**, **ACM (HTTPS)**, and **Route 53**, automated via **GitHub Actions OIDC** (zero static AWS keys).
- **Machinato Flow MVP (`apps/machinato-flow/`):** Serverless workflow & approvals backend on AWS (**API Gateway + Step Functions + Python Lambda + DynamoDB + EventBridge + Amazon SES**), provisioned with Terraform and pre-validated locally using **LocalStack**.
- **Linux Configuration as Code (`ansible/`):** Repeatable Ansible playbooks for hardening, package management, and agent deployment on Linux servers (`GM-FS01`, `GM-MON01`).

## Contents

- `apps/website/` — Grand Machinato corporate website (pre-staged).
- `apps/machinato-flow/` — Serverless workflow backend (planned).
- `terraform/aws/` & `terraform/azure/` — Multi-cloud IaC modules.
- `ansible/` — Linux configuration playbooks.
- `infrastructure/` — VM and cloud topology JSON schemas.
- `evidences/` — Validation screenshots.