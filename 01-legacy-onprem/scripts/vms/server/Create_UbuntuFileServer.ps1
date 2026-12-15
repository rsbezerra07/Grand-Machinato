<#
.SYNOPSIS
    Creates the Ubuntu File Server VM with LAN adapter tagged for VLAN 70.
#>

# Require elevation
$CurrentIdentity = [Security.Principal.WindowsIdentity]::GetCurrent()
$Principal = [Security.Principal.WindowsPrincipal]::new($CurrentIdentity)

if (-not $Principal.IsInRole(
    [Security.Principal.WindowsBuiltInRole]::Administrator
)) {
    Write-Error "Administrator privileges are required. Run this script as Administrator."
    exit 1
}


# Find repository root containing .env
$CurrentDir = $PSScriptRoot

while ($CurrentDir -and -not (Test-Path -LiteralPath (Join-Path $CurrentDir ".env"))) {
    $ParentDir = Split-Path -Parent $CurrentDir

    # Prevent an infinite loop at the filesystem root
    if ([string]::IsNullOrWhiteSpace($ParentDir) -or
        $ParentDir -eq $CurrentDir) {
        $CurrentDir = $null
        break
    }

    $CurrentDir = $ParentDir
}

if (-not $CurrentDir) {
    Write-Error ".env not found in the repository root."
    exit 1
}


# Read .env
$EnvFile = Join-Path $CurrentDir ".env"
$Config = @{}

foreach ($Line in Get-Content -LiteralPath $EnvFile) {
    $TrimmedLine = $Line.Trim()

    # Ignore empty lines and comments
    if ([string]::IsNullOrWhiteSpace($TrimmedLine) -or
        $TrimmedLine.StartsWith("#")) {
        continue
    }

    if ($TrimmedLine -match '^([^=]+?)\s*=\s*(.*)$') {
        $Key = $Matches[1].Trim()
        $Value = $Matches[2].Trim().Trim('"', "'")
        $Config[$Key] = $Value
    }
}




# Ubuntu File Share Server VM configuration
$VMName = $Config['UbuntuServerVMName']
$VMPath = $Config['UbuntuServerVMPath']
$ISOPath = $Config['UbuntuServerVMISOPath']


# Network configuration
$LANVMSwitchName = $Config['LANvSwitchName']
$VLANID = 70


# Validate required configuration
$RequiredConfig = [ordered]@{
    UbuntuServerVMName  = $VMName
    UbuntuServerVMPath  = $VMPath
    UbuntuServerVMISOPath = $ISOPath
    LANvSwitchName     = $LANVMSwitchName
}

foreach ($Entry in $RequiredConfig.GetEnumerator()) {
    if ([string]::IsNullOrWhiteSpace([string]$Entry.Value)) {
        Write-Error ".env must define $($Entry.Key)."
        exit 1
    }
}


# Validate ISO
if (-not (Test-Path -LiteralPath $ISOPath -PathType Leaf)) {
    Write-Error "Ubuntu Server installer ISO not found: $ISOPath"
    exit 1
}


# Validate LAN Hyper-V virtual switch
if (-not (Get-VMSwitch -Name $LANVMSwitchName -ErrorAction SilentlyContinue)) {
    Write-Error "Hyper-V virtual switch not found: $LANVMSwitchName"
    exit 1
}


# Prevent accidental duplicate creation
if (Get-VM -Name $VMName -ErrorAction SilentlyContinue) {
    Write-Error "A VM named '$VMName' already exists."
    exit 1
}


# Ensure the parent storage directory exists
if (-not (Test-Path -LiteralPath $VMPath -PathType Container)) {
    New-Item `
        -ItemType Directory `
        -Path $VMPath `
        -Force | Out-Null
}


# Virtual disk
$VHDPath = Join-Path $VMPath "$VMName.vhdx"


try {
    Write-Host "Creating Ubuntu File Server VM: $VMName" -ForegroundColor Cyan


    # Create Generation 2 VM attached to the LAN switch
    New-VM `
        -Name $VMName `
        -MemoryStartupBytes 2GB `
        -Generation 2 `
        -NewVHDPath $VHDPath `
        -NewVHDSizeBytes 20GB `
        -Path $VMPath `
        -SwitchName $LANVMSwitchName | Out-Null


    # Configure CPU
    Set-VM `
        -Name $VMName `
        -ProcessorCount 2


    # Configure Dynamic Memory
    Set-VMMemory `
        -VMName $VMName `
        -DynamicMemoryEnabled $false 

        
    # Get the initial network adapter
    $NetworkAdapter = Get-VMNetworkAdapter -VMName $VMName

    if (@($NetworkAdapter).Count -ne 1) {
        throw "Expected one network adapter, but found $(@($NetworkAdapter).Count)."
    }


    # Rename the initial network adapter to LAN
    Rename-VMNetworkAdapter `
        -VMNetworkAdapter $NetworkAdapter `
        -NewName "LAN"


    # Configure the LAN adapter as an access port on VLAN 70
    Set-VMNetworkAdapterVlan `
        -VMName $VMName `
        -VMNetworkAdapterName "LAN" `
        -Access `
        -VlanId $VLANID


    # Enable MAC address spoofing
    Set-VMNetworkAdapter `
        -VMName $VMName `
        -Name "LAN" `
        -MacAddressSpoofing On


    # Enable Secure Boot 
    Set-VMFirmware `
        -VMName $VMName `
        -EnableSecureBoot on `
        -SecureBootTemplate "MicrosoftUEFICertificateAuthority"


    # Mount Ubuntu Server installation ISO
    Add-VMDvdDrive `
        -VMName $VMName `
        -Path $ISOPath


    # Get the DVD drive
    $DVD = Get-VMDvdDrive -VMName $VMName

    if (-not $DVD) {
        throw "The Ubuntu Server installation DVD drive could not be found."
    }


    # Put DVD first in the Generation 2 boot order
    Set-VMFirmware `
        -VMName $VMName `
        -FirstBootDevice $DVD


    # Display success information
    Write-Host ""
    Write-Host "VM '$VMName' was created successfully." -ForegroundColor Green

    Write-Host ""
    Write-Host "Virtual machine configuration:" -ForegroundColor Cyan
    Write-Host "VM Name:          $VMName"
    Write-Host "VM Path:          $VMPath"
    Write-Host "VHD:              $VHDPath"
    Write-Host "VHD Size:         20 GB"
    Write-Host "ISO:              $ISOPath"
    Write-Host "Generation:       2"
    Write-Host "Processors:       2"
    Write-Host "Startup Memory:   2 GB"
    Write-Host "Dynamic Memory:   Disabled"
    Write-Host "LAN Switch:       $LANVMSwitchName"
    Write-Host "VLAN:             $VLANID"
    Write-Host "MAC Spoofing:     Enabled"
    Write-Host "Secure Boot:      Enabled"


    # Display network adapter configuration
    Write-Host ""
    Write-Host "Network adapter:" -ForegroundColor Cyan

    Get-VMNetworkAdapter -VMName $VMName |
        Select-Object `
            Name,
            SwitchName,
            MacAddress,
            MacAddressSpoofing |
        Format-Table -AutoSize


    # Display VLAN configuration
    Write-Host ""
    Write-Host "VLAN configuration:" -ForegroundColor Cyan

    Get-VMNetworkAdapterVlan `
        -VMName $VMName `
        -VMNetworkAdapterName "LAN" |
        Format-Table -AutoSize


    # Display memory configuration
    Write-Host ""
    Write-Host "Memory configuration:" -ForegroundColor Cyan

    Get-VMMemory -VMName $VMName |
        Format-Table -AutoSize


    # Display security configuration
    Write-Host ""
    Write-Host "VM security configuration:" -ForegroundColor Cyan

    Get-VMSecurity -VMName $VMName |
        Format-List


    # Display firmware configuration
    Write-Host ""
    Write-Host "Firmware configuration:" -ForegroundColor Cyan

    Get-VMFirmware -VMName $VMName |
        Select-Object `
            SecureBoot,
            SecureBootTemplate,
            BootOrder |
        Format-List
}
catch {
    Write-Error "Failed to create VM '$VMName': $($_.Exception.Message)"
    exit 1
}
