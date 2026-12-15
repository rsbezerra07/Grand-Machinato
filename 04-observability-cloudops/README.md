# Phase 4: Unified Cloud Observability, Multi-OS & Hybrid CloudOps

Consolidates hybrid on-premises and multi-cloud telemetry under **Datadog Pro as Code**, extends Intune compliance to Linux endpoints, and demonstrates AWS CloudOps, event-driven integration, and FinOps automation.

## Planned Scope

- **Datadog Pro as Code (`terraform/datadog/`):** Retires local Phase 1 Zabbix/Grafana containers (`docker compose down`) in favor of **Datadog Pro** as the single observability plane across on-premises Hyper-V/AD/Ubuntu hosts, Azure, and AWS — covering **Application Performance Monitoring (APM)**, **security log aggregation**, AWS IAM integration, dashboards, and alerting monitors versioned in Terraform.
- **Multi-OS Endpoint Governance (Linux on Intune):** Enrolls a **corporate Linux workstation into Microsoft Intune** for cross-platform compliance and policy enforcement *(retiring earlier high-cost AWS EC2 macOS Dedicated Host plans)*.
- **Machinato Nexus MVP (`apps/machinato-nexus/`):** Event-driven integration engine (**API Gateway + Amazon SQS + Dead-Letter Queues + Python Lambda + EventBridge + S3**) with end-to-end execution state, retries, and failure visibility in Datadog.
- **Ephemeral Hybrid Networking & Zero-SSH CloudOps (`terraform/aws-hybrid/`):** Ephemeral **AWS Site-to-Site VPN** connecting the on-premises pfSense HA cluster to an AWS VPC (provisioned and destroyed with Terraform) alongside zero-SSH Linux management via **AWS Systems Manager (SSM Session Manager)**.
- **Python CloudOps & FinOps Automation (`automation/`):** Automated encrypted S3 backups (`boto3`) with Lifecycle rules from `GM-FS01` and a scheduled **AWS Lambda FinOps Guardrail** to detect and stop idle cloud resources.
- **Future Exploration (Post-Phase 4):** *Machinato Atlas* (governed enterprise knowledge & grounded AI concept using S3 and Amazon Bedrock on demand).

## Contents

- `apps/machinato-nexus/` — Event-driven integration workers and handlers.
- `terraform/aws-hybrid/` — Ephemeral AWS VPC, Site-to-Site VPN, and SSM-managed Linux modules.
- `terraform/datadog/` — Observability-as-Code Terraform definitions.
- `automation/` — Python (`boto3`) backup and FinOps scripts.
- `infrastructure/` — Hybrid topology and VM JSON schemas.
- `evidences/` — Validation screenshots and Datadog dashboard captures.