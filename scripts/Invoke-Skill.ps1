<#
.SYNOPSIS
PowerShell runner for ai-ceo-assistant.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-ceo-assistant'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Cần tổng hợp nhiều báo cáo rời rạc (Sales, Marketing, Tài chính, Vận hành, Nhân sự) thành Executive Daily/Weekly Briefing',
    'Đứng trước các lựa chọn chiến lược/vận hành cần lập Decision Memo (Bối cảnh, Phương án, Đánh đổi, Khuyến nghị, Người chịu trách nhiệm, Hạn chót)',
    'Muốn rà soát tiến độ OKR/KPI theo trạng thái Red-Amber-Green (RAG) và xác định nút thắt cần CEO can thiệp'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI CEO Assistant - Synthesize executive briefings and decision memos | Tổng hợp báo cáo và việc cần quyết định'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
