---
name: task-complete-popup
description: Show a silent local Windows completion popup after an authorized coding task and its required checks finish. Use when the user requests completion popups or project instructions require them. Not for reminders, account notifications, or unfinished work.
---

# Task completion popup

Use the bundled C-style receipt card: warm ivory, muted olive text and button, a small #F7CAC9 check icon, task summary, optional factual checks, and a dashed footer. No sound, auto-dismiss timer, account service, or focus stealing. The user closes it with the button, X, or Escape while the popup has keyboard focus.

## When to display

- Finish the requested work and necessary verification before showing one popup, immediately before the final answer. Do not announce success while work is blocked, failed, or awaiting user input.
- Keep notification authorization scoped to the current request/session or applicable project guidance. Installing this skill alone is not a global task-end hook.
- If another project notification already satisfies the request, do not show a duplicate.
- This helper requires a local interactive Windows desktop and Windows PowerShell 5.1 with WPF. It does not notify a local desktop from a remote Linux/cloud environment. Report unavailable execution honestly; do not substitute account notifications.

## Run

1. Write a UTF-8 JSON payload under the project's .cache/completion-popup/ (or another writable temporary directory). Use structured serialization, not shell interpolation of task text:

~~~json
{
  "project": "Project name",
  "title": "작업을 마쳤어요.",
  "message": "실제로 완료한 변경을 한두 문장으로 설명합니다.",
  "checks": ["실제로 통과한 확인 항목"],
  "resultUrl": "http://localhost:3000"
}
~~~

Use the current project name, not LearnCraft by default. Prefer a short title and 0–3 concise checks. Omit checks that were not performed; an empty list hides the section. Omit resultUrl unless there is a useful, confirmed HTTP(S) result/preview URL. The button opens it only on the user's click. Never include credentials or sensitive source content.

2. Resolve the directory containing this SKILL.md. Call scripts/start-popup.ps1 from that directory, using an ordinary hidden/non-TTY PowerShell command:

~~~powershell
& '<resolved-skill-directory>\scripts\start-popup.ps1' -PayloadPath '<absolute-payload.json>' -OutputDirectory '<project>\.cache\completion-popup'
~~~

The launcher creates a separate hidden STA PowerShell process and returns JSON with ProcessId, Displayed, Preview, Stdout, and Stderr. It waits at most 15 seconds for the rendered marker, not for dismissal. A visible console is unnecessary. If the host kills background helpers, use the environment's authorized background execution mechanism; do not bypass permission failures.

3. Confirm Displayed is true and check Stderr before saying the popup appeared. If startup fails, inspect logs and the returned/reported process before retrying to avoid duplicate windows. Report failure rather than falsely announcing delivery.

For offline visual validation, pass -PreviewOnly to the launcher. It saves a PNG without showing a completion notification; Displayed is false. Use this while work is still in progress.

## Reuse

Keep this folder self-contained. Do not hard-code a project path or automatically edit global instructions, other repositories, or account settings. When the user requests persistence in a project, add a scoped instruction to its AGENTS.md to use this skill after completed coding tasks. For installation and invocation details see the host's supported skill locations; a discoverable skill is not an unconditional completion hook.
