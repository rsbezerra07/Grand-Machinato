# Phase 1: Legacy On-Premises Infrastructure

Builds the traditional on-premises corporate core for `machinato.corp` across four departments (IT, HR, Sales, and Marketing), covering Active Directory, internal PKI, DNS/DHCP, WDS/MDT imaging, IIS legacy intranet, AD-integrated Linux Samba file services, and containerized on-premises monitoring.

## Scope

- **Identity & Core Network (`GM-DC01`, VLAN 10):** Windows Server 2012 R2 Domain Controller (`10.77.10.10`) managing AD DS, Forward/Reverse DNS zones, multi-VLAN DHCP scopes (via pfSense HA DHCP Relay), and departmental GPOs (including corporate wallpapers).
- **Internal Root CA (AD CS):** Distributes the trusted internal root certificate to domain-joined devices via GPO and issues internal TLS certificates for on-premises HTTPS (Port 443) services.
- **Legacy OS Deployment (`VLAN 60`):** Automated Windows 10 provisioning via WDS and MDT, plus automated installation of core utilities (Google Chrome, 7-Zip) and role-specific departmental applications.
- **Enterprise Browser Governance:** Centralized Microsoft Edge and Google Chrome policies via ADMX templates in the AD DS Central Store (security baselines, extension allowlists, and departmental bookmarks).
- **Legacy Intranet (`intranet.machinato.corp`):** Internal IIS portal for departmental resources, IT support pages, corporate announcements, and IE Mode compatibility baselines.
- **Linux File Server (`GM-FS01`, VLAN 70):** Ubuntu Server VM with dedicated data disk, static networking, SSH administration, and Active Directory–integrated Samba shares.
- **Containerized Monitoring Baseline (`GM-MON01`, VLAN 80):** Dedicated Ubuntu Linux Docker host running **Zabbix**, **Grafana**, PostgreSQL, and a reverse proxy (Nginx/Caddy) via Docker Compose over **HTTPS (Port 443)** backed by the Internal Root CA, collecting Windows/Linux host metrics and pfSense SNMP telemetry.

## Contents

- `infrastructure/` — VM JSON schemas (`Windows_SRV_2012R2_VM.json`, `Ubuntu_FileServer_VM.json`), legacy IIS Intranet (`intranet/`), departmental wallpapers (`wallpapers/`), and upcoming Docker Compose monitoring definitions.
- `scripts/vms/server/` — Hyper-V provisioning scripts (`Create_WinServer_DC.ps1`, `Create_UbuntuFileServer.ps1`).
- `evidences/` — Deployment and validation screenshots.

> Shared VM lifecycle utilities live in [`../shared/hyperv-toolkit/`](../shared/hyperv-toolkit/).