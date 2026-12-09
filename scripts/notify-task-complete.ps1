param(
    [string]$Title = '작업을 마쳤어요.',
    [string]$Message = '요청하신 작업을 마쳤습니다.',
    [string]$Project = 'LearnCraft',
    [string[]]$Checks = @(),
    [string]$ResultUrl = '',
    [string]$PayloadPath = '',
    [string]$PreviewPath = '',
    [switch]$PreviewOnly
)
# Project adapter; portable implementation lives in the reusable skill.
$renderer = Join-Path $PSScriptRoot '..\skills\task-complete-popup\scripts\notify-task-complete.ps1'
if (-not $PSBoundParameters.ContainsKey('Project')) { $PSBoundParameters['Project'] = $Project }
& $renderer @PSBoundParameters
