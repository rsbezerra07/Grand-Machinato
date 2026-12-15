# Grand-Machinato

![Hyper-V](https://img.shields.io/badge/Hyper--V-18181B?style=for-the-badge)
![pfSense](https://img.shields.io/badge/pfSense-212121?style=for-the-badge&logo=pfsense&logoColor=white)
![Windows Server](https://img.shields.io/badge/Windows_Server-0078D6?style=for-the-badge)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Microsoft Intune](https://img.shields.io/badge/Intune-0078D4?style=for-the-badge)
![Microsoft Azure](https://img.shields.io/badge/Azure-0078D4?style=for-the-badge)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge)
![Terraform](https://img.shields.io/badge/Terraform-7B42BC?style=for-the-badge&logo=terraform&logoColor=white)
![Ansible](https://img.shields.io/badge/Ansible-EE0000?style=for-the-badge&logo=ansible&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![PowerShell](https://img.shields.io/badge/PowerShell-5391FE?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Datadog](https://img.shields.io/badge/Datadog-632CA6?style=for-the-badge&logo=datadog&logoColor=white)
![Zabbix](https://img.shields.io/badge/Zabbix-D40000?style=for-the-badge&logo=zabbix&logoColor=white)
![Grafana](https://img.shields.io/badge/Grafana-F46800?style=for-the-badge&logo=grafana&logoColor=white)

## Enterprise Infrastructure Modernization, IaC, DevOps & Multi-Cloud Architecture Lab

**Grand-Machinato** (`machinato.corp`) is an end-to-end enterprise infrastructure lab that simulates the technological evolution of an organization — from traditional on-premises legacy operations (Active Directory, Internal PKI, IIS, WDS/MDT, Linux Samba, containerized Zabbix/Grafana) through centralized endpoint lifecycle management and hybrid cloud governance (Azure + AWS) into Infrastructure as Code (IaC), CI/CD automation, serverless product architectures, and unified SaaS observability with Datadog.

---

## Repository Structure

```text
Grand-Machinato/
├── .github/workflows/           # CI/CD pipelines (linting, validation, OIDC cloud deploys)
├── shared/
│   └── hyperv-toolkit/          # Centralized Hyper-V VM lifecycle PowerShell utilities
├── 00-baseline/                 # Hyper-V vSwitches, VM/network JSON specs & pfSense HA (CARP + pfsync)
├── 01-legacy-onprem/            # AD DS, DNS, DHCP, Internal Root CA, WDS/MDT, IIS Intranet, GM-FS01 (Samba) & GM-MON01 (Docker Zabbix/Grafana)
├── 02-workplace-modernization/  # Windows Server 2025 upgrade, MECM/SCCM (SQL Server 2025), PSADT & Windows 11 25H2 rings
├── 03-hybrid-cloud/             # Azure (Entra ID, Intune 25H2→26H2+, Defender, Arc) + AWS (Website S3/CloudFront + Machinato Flow) + Terraform/Ansible
└── 04-observability-cloudops/   # Datadog Pro as Code (APM/Logs), Intune Linux, Machinato Nexus (SQS/DLQ), Ephemeral AWS VPN/SSM & FinOps
```

Every phase follows a consistent lowercase layout (`infrastructure/` for VM/network JSON schemas and static assets, `evidences/` for validation screenshots, plus phase-specific `scripts/`, `apps/`, `terraform/`, `ansible/`, or `automation/` folders).

---

## Network Architecture & Baseline (`00-baseline`)

The perimeter and internal routing rely on a High Availability (HA) cluster of two **pfSense** virtual appliances running on Hyper-V (`GM-FW-01` and `GM-FW-02`). The cluster uses **CARP** for virtual IP failover and **`pfsync`** for state table replication across four dedicated virtual switches:

- **WAN (`GM_WAN_CORP` – External):** Bridges the pfSense cluster to the physical network adapter for outbound Internet connectivity.
- **ADMIN (`GM_ADMIN_CORP` – Internal):** Dedicated management link between the Hyper-V host and the pfSense WebGUI (`192.168.1.0/24`).
- **LAN (`GM_LAN_CORP` – Private):** Operates as an 802.1Q VLAN trunk isolating corporate departments under the `10.77.0.0/16` address space.
- **SYNC (`GM_SYNC_CORP` – Private):** Dedicated point-to-point link for high-availability state synchronization between firewall nodes.

### 802.1Q VLAN Segmentation

| VLAN ID | Tag | Department / Role | Subnet | Gateway (CARP VIP) |
| :--- | :--- | :--- | :--- | :--- |
| 10 | SRV | Core Servers | `10.77.10.0/24` | `10.77.10.1` |
| 20 | IT | Information Technology | `10.77.20.0/24` | `10.77.20.1` |
| 30 | HR | Human Resources | `10.77.30.0/24` | `10.77.30.1` |
| 40 | SAL | Sales Department | `10.77.40.0/24` | `10.77.40.1` |
| 50 | MKT | Marketing Department | `10.77.50.0/24` | `10.77.50.1` |
| 60 | PXE | OS Provisioning | `10.77.60.0/24` | `10.77.60.1` |
| 70 | OSS | Open-Source Services | `10.77.70.0/24` | `10.77.70.1` |
| 80 | MON | Monitoring & Telemetry | `10.77.80.0/24` | `10.77.80.1` |

---

## Evolutionary Roadmap

### Phase 1: Legacy On-Premises Infrastructure (`01-legacy-onprem`) — *In Progress*

Establishes foundational identity, internal PKI, networking, legacy OS deployment, Linux file services, and containerized on-premises monitoring for four corporate departments (IT, HR, Sales, and Marketing).

- **Identity & Core Network:** Windows Server 2012 R2 Domain Controller (`GM-DC01`, `10.77.10.10`, VLAN 10) managing `machinato.corp` (AD DS), Forward/Reverse DNS zones, multi-VLAN DHCP scopes (via pfSense HA DHCP Relay), and OU-based Group Policy Objects (GPOs), including departmental corporate wallpapers.
- **Internal Root CA (PKI):** Configures an internal Certificate Authority (AD CS) to distribute trusted root certificates to domain-joined endpoints via GPO and issue internal TLS certificates so on-premises services run securely over **HTTPS (Port 443)**.
- **Legacy OS Deployment:** Automated Windows 10 provisioning via Windows Deployment Services (WDS) and Microsoft Deployment Toolkit (MDT) over `VLAN 60`.
- **Baseline Software:** Automated installation of core utilities (Google Chrome and 7-Zip) alongside role-specific departmental applications.
- **Enterprise Browser Governance:** Centralized configuration of Microsoft Edge and Google Chrome via ADMX Administrative Templates in the AD DS Central Store, enforcing security baselines, extension allowlists, and departmental bookmarks.
- **Legacy Intranet:** Internal IIS website (`intranet.machinato.corp`) providing a centralized portal for departmental resources, IT support pages, corporate announcements, and legacy IE Mode compatibility baselines.
- **Linux File Server (`GM-FS01`, VLAN 70):** Ubuntu Server VM provisioned with a dedicated data disk, static networking, and validated SSH access — integrating Samba network shares with Active Directory for department-level access control.
- **On-Premises Monitoring Baseline (`GM-MON01`, VLAN 80):** Dedicated Ubuntu Linux Docker host in `VLAN 80` running **Zabbix**, **Grafana**, PostgreSQL, and a reverse proxy (Nginx/Caddy) via **Docker Compose**. Exposes dashboards over **HTTPS (Port 443)** (`https://zabbix.machinato.corp` and `https://grafana.machinato.corp`) signed by the **Internal Root CA**, collecting Windows/Linux host metrics and pfSense SNMP telemetry across segmented VLAN firewall rules before migrating to SaaS observability in Phase 4.

### Phase 2: Endpoint Management Modernization (`02-workplace-modernization`) — *Planned*

Retires legacy WDS imaging in favor of centralized lifecycle management using Microsoft Endpoint Configuration Manager (MECM / SCCM) backed by **SQL Server 2025**, while introducing initial DevOps quality gates in the repository.

- **Domain Controller Modernization:** Upgrade the legacy Windows Server 2012 R2 Domain Controller to Windows Server 2025 for modern security and performance.
- **Content & Patching (MECM / WSUS):** Centralizes OS deployment and patching through a dedicated Distribution Point (DP) and Software Update Point (**SUP / WSUS**) backed by **SQL Server 2025**.
- **Standardized Packaging (PSADT):** Wraps enterprise applications using the PowerShell App Deployment Toolkit (PSADT) for standardized logging and installation prompts.
- **OS Upgrade Rings (Windows 10 → 11 25H2):** Automates in-place upgrades migrating legacy Windows 10 endpoints to **Windows 11 25H2** using phased task sequences.
- **Repository Quality Gates (CI):** GitHub Actions workflows running `PSScriptAnalyzer` on PowerShell scripts and automated validation checks on web assets.

### Phase 3: Hybrid Cloud, IaC & Product Launch (`03-hybrid-cloud`) — *Planned*

Transitions the organization into multi-cloud operations (**Microsoft Azure + AWS**), combining modern endpoint governance with **Terraform**, **Ansible**, and **GitHub Actions OIDC**.

- **Hybrid Identity, Co-Management & Autopilot:** Synchronizes local Active Directory objects to **Microsoft Entra ID** via the Entra Cloud Sync agent, bridges MECM and **Microsoft Intune** for shared workload governance, and provisions cloud-native endpoints via **Windows Autopilot**.
- **Zero-Trust Endpoint Security:** Implements **Microsoft Defender for Endpoint** and **Microsoft Defender for Identity** to enforce endpoint compliance, threat detection, and lateral movement prevention.
- **Hybrid Application Deployment:** Leverages Microsoft Intune to deploy **`.intunewin`** packaged applications to co-managed and cloud-native endpoints.
- **Intune Windows Update Rings (`25H2 → 26H2+`):** Configures phased Windows Update for Business rings in Microsoft Intune to manage feature upgrades from **Windows 11 25H2 to 26H2** and subsequent builds.
- **Supporting Legacy Web Applications:** Uses **Microsoft Admin Center Edge Administration** to configure legacy intranet applications for modern browsers, enforcing IE Mode when required.
- **Hybrid Server Governance (Azure Arc):** Onboards local servers to **Azure Arc** for centralized **Azure Policy**, RBAC, and automated patching via **Azure Update Manager**.
- **Modernized Cloud Applications (Azure):** Replaces heavy always-on VMs with containerized/PaaS deployments via Terraform for the corporate e-commerce platform (**WordPress**) and ITSM system (**GLPI**) while keeping cloud spend controlled.
- **Corporate Website on AWS (IaC + CI/CD):** Deploys the **Grand Machinato** Vite/React corporate website (`03-hybrid-cloud/apps/website/`) to a private **Amazon S3** bucket served through **Amazon CloudFront (OAC)**, **ACM (HTTPS)**, and **Route 53**, automated via **GitHub Actions using OIDC** (zero static AWS access keys).
- **Machinato Flow MVP (AWS Serverless):** Brings the website's *Workflow Automation & Approvals* product concept to life using **API Gateway + AWS Step Functions + Python Lambda + DynamoDB + EventBridge + Amazon SES**, provisioned with Terraform and pre-validated locally using **LocalStack**.
- **Linux Configuration as Code:** Uses **Ansible** playbooks for repeatable hardening, package management, and agent deployment on Linux servers (`GM-FS01`, `GM-MON01`).

### Phase 4: Unified Cloud Observability, Multi-OS & Hybrid CloudOps (`04-observability-cloudops`) — *Planned*

Consolidates telemetry into a single SaaS observability plane, extends Intune compliance to Linux endpoints, and proves hybrid AWS/on-premises CloudOps patterns with strict FinOps discipline.

- **Datadog Pro as Code (`terraform/datadog/`):** Retires local Zabbix/Grafana containers (`docker compose down`) in favor of **Datadog Pro** as the unified observability platform across on-premises Hyper-V/AD/Ubuntu hosts, Azure, and AWS — including **Application Performance Monitoring (APM)**, **security log aggregation**, AWS IAM integration, dashboards, and alerting monitors versioned in Terraform.
- **Multi-OS Endpoint Governance (Linux on Intune):** Enrolls a **corporate Linux workstation into Microsoft Intune** for cross-platform compliance and policy enforcement *(replacing earlier high-cost AWS EC2 macOS Dedicated Host plans)*.
- **Machinato Nexus MVP (Event-Driven Integration):** Implements the *Cloud Integration & Orchestration* product concept on AWS using **API Gateway + Amazon SQS (with Dead-Letter Queues) + Python Lambda + EventBridge + S3**, exposing execution state, retries, and failures directly in Datadog.
- **Ephemeral Hybrid Networking & Zero-SSH CloudOps:** Connects the on-premises pfSense HA cluster to an **AWS VPC** via an ephemeral **AWS Site-to-Site VPN** provisioned and destroyed with Terraform, and manages Linux EC2 instances and hybrid servers exclusively through **AWS Systems Manager (SSM Session Manager)** — eliminating public SSH (port 22).
- **Python CloudOps & FinOps Automation (`boto3`):** Automated encrypted backups from the on-premises Ubuntu File Server to **Amazon S3** (with Lifecycle transitions) and a scheduled **AWS Lambda FinOps Guardrail** to detect and stop idle cloud resources automatically.
- **Future Exploration (Post-Phase 4):** *Machinato Atlas* (governed enterprise knowledge & grounded AI concept exploring S3 and Amazon Bedrock on demand).

---

## FinOps & Cloud Engineering Principles

- **Local-First Validation:** AWS Terraform modules and serverless workflows are tested locally with **LocalStack** before deploying to real cloud accounts.
- **Ephemeral Infrastructure:** Hourly-billed resources (such as Site-to-Site VPNs, NAT Gateways, and test compute) are provisioned via `terraform apply` for validation sessions and cleaned up via `terraform destroy`.
- **Zero Static Credentials:** CI/CD pipelines authenticate to AWS and Azure using **GitHub Actions OIDC** federated identities rather than long-lived access keys.

---

## Project Updates

For a detailed history of features, architectural changes, and deployment evidence, see the **[Grand-Machinato Changelog](./CHANGELOG.md)**.