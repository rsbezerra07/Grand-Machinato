# Phase 0: Network Architecture & Baseline

Establishes the Hyper-V virtual switching layer and the High Availability (HA) **pfSense** perimeter firewall cluster (`GM-FW-01` and `GM-FW-02`) with CARP virtual IP failover, `pfsync` state synchronization, and 802.1Q VLAN trunking (`VLAN 10` through `VLAN 80`).

## Contents

- `infrastructure/` — JSON schemas documenting the four Hyper-V vSwitches (`Networks.json`) and pfSense HA node specifications (`pfSense_VM_01.json`, `pfSense_VM_02.json`).
- `scripts/vmswitches/` — PowerShell scripts to create, validate, trunk, rename, and remove Hyper-V virtual switches.
- `scripts/vms/pfsense/` — PowerShell scripts to provision `GM-FW-01` and `GM-FW-02`.
- `evidences/` — Validation screenshots of vSwitches, VLAN interfaces, trunking, CARP VIPs, and HA failover.

> Shared VM lifecycle utilities live in [`../shared/hyperv-toolkit/`](../shared/hyperv-toolkit/).
