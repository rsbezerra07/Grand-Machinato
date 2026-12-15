# Shared Hyper-V Toolkit

Centralized PowerShell utilities used across all Hyper-V phases of **Grand-Machinato** to avoid duplicating VM lifecycle scripts.

## Scripts

- `Check_Activate_VMs.ps1` — Lists VMs and starts the selected virtual machine.
- `Check_Deactivate_VMs.ps1` — Lists running VMs and gracefully shuts down or turns off the selected virtual machine.
- `Check_Add_SCSI_Controller.ps1` — Safely attaches a new or existing SCSI controller/data disk to a VM (prompting for shutdown and restart as needed).
- `Check_Remove_SCSI_Controller.ps1` — Safely removes a selected SCSI controller from a VM.
- `Check_DeleteVM.ps1` — Lists VMs with details and deletes the selected VM after explicit confirmation.
- `Rename_VMs.ps1` — Renames a selected Hyper-V virtual machine.
