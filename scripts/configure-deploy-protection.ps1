# configure-deploy-protection.ps1 - ADR-0056
#
# For each app: only the default branch may deploy to production, and nobody has
# to approve it. Run it only after the app's deploy.yml checks the live site and
# can go back (the workflow file ship.yml exists on the default branch); the
# script skips apps where it doesn't.
#
# The branch rule comes first on purpose. The AWS deploy roles trust the
# environment, so without it a workflow on any branch could deploy.
#
# Usage: pwsh scripts/configure-deploy-protection.ps1   (needs gh signed in as the owner)

$ErrorActionPreference = 'Stop'

$targets = @(
    @{ repo = 'game-night-pwa'; env = 'github-pages' },
    @{ repo = 'splendor';       env = 'github-pages' },
    @{ repo = 'meal-planner';   env = 'production' },
    @{ repo = 'jaetill-portal'; env = 'production' },
    @{ repo = 'draft';          env = 'production' }
)

function Set-DeployEnvironment($path, $reviewers) {
    $body = @{
        reviewers                = @($reviewers)
        deployment_branch_policy = @{ protected_branches = $false; custom_branch_policies = $true }
    } | ConvertTo-Json -Depth 5
    $body | gh api -X PUT $path --input - | Out-Null
    if ($LASTEXITCODE) { throw "Could not update $path" }
}

foreach ($t in $targets) {
    $repo = "repos/jaetill/$($t.repo)"
    $path = "$repo/environments/$($t.env)"
    $branch = gh api $repo --jq .default_branch

    gh api "$repo/contents/.github/workflows/ship.yml?ref=$branch" --silent
    if ($LASTEXITCODE) { Write-Host "$($t.repo): skipped, ship.yml is not on $branch yet"; continue }

    # GitHub rejects every deploy that is waiting when the rules change, and the app
    # would then roll back for no reason. Clear those first.
    $waiting = @(gh api "$repo/actions/runs?status=waiting" --jq '.workflow_runs[].id')
    if ($LASTEXITCODE) { throw "$($t.repo): could not look for waiting deploys" }
    if ($waiting.Count) {
        Write-Host "$($t.repo): skipped, cancel the waiting deploys first, then rerun the newest: $($waiting -join ', ')"
        continue
    }

    # Keep whoever is a reviewer now until the branch rule is confirmed.
    $current = gh api $path | ConvertFrom-Json
    $rule = $current.protection_rules | Where-Object { $_.type -eq 'required_reviewers' }
    $reviewers = @($rule.reviewers | Where-Object { $_ } | ForEach-Object { @{ type = $_.type; id = $_.reviewer.id } })
    Set-DeployEnvironment $path $reviewers

    $allowed = @(gh api "$path/deployment-branch-policies" --jq '.branch_policies[].name')
    if ($allowed -notcontains $branch) {
        gh api -X POST "$path/deployment-branch-policies" -f name=$branch | Out-Null
        $allowed = @(gh api "$path/deployment-branch-policies" --jq '.branch_policies[].name')
    }
    if ($allowed.Count -ne 1 -or $allowed[0] -ne $branch) {
        throw "$($t.repo): expected only $branch to be allowed, found: $($allowed -join ', '). The reviewer was left in place."
    }

    Set-DeployEnvironment $path @()
    Write-Host "$($t.repo): $($t.env) deploys from $branch only, without approval"
}
