# Registers the hidden resume watcher to start at every logon, and starts it now.
$name = "PortfolioResumeSync"
$launcher = Join-Path $PSScriptRoot "resume-sync-launcher.vbs"
$action = New-ScheduledTaskAction -Execute "wscript.exe" -Argument "`"$launcher`""
$trigger = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
  -ExecutionTimeLimit ([TimeSpan]::Zero) -StartWhenAvailable
Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Force | Out-Null
Start-ScheduledTask -TaskName $name
Write-Host "Installed and started '$name'. To remove: Unregister-ScheduledTask -TaskName $name -Confirm:`$false"
