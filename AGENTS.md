<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project workflow preferences

- Keep agent command execution out of visible console windows on Windows. Use `exec_command` with `login: false` and `tty: false` for ordinary commands.
- When starting background processes with PowerShell, use `Start-Process -WindowStyle Hidden` and redirect output to logs when needed. Do not launch visible `cmd /c start`, terminal windows, or interactive shells unless the user requests them.
- These options control agent-launched commands; do not claim they suppress windows created by the Codex host unless that behavior has been verified.

- When recommending a Git commit message, always include the work duration and the exact model configuration used in the commit body.
- Write the duration as `작업 시간: ...`.
- Write the full exposed model identifier and reasoning effort as `작업 모델: gpt-5.6-sol medium` rather than using a broad family name such as `Codex (GPT-5)`. Do not omit the reasoning effort or guess unavailable configuration values.

## Local completion notification

- After an authorized coding task and its required checks finish, use the task-complete-popup skill to show one silent local Windows popup immediately before the final answer. Do not show success while work is unfinished or blocked.
- The portable skill lives in [skills/task-complete-popup/SKILL.md](skills/task-complete-popup/SKILL.md). Its launcher is skills/task-complete-popup/scripts/start-popup.ps1. The existing scripts/notify-task-complete.ps1 entry point remains a project adapter.
- Use the C-style receipt design: warm ivory background, muted olive title/button, a small #F7CAC9 check icon, factual summary/checks, and dashed footer. Include only checks actually performed. Omit the results button when there is no useful confirmed URL.
- Keep agent consoles hidden. The launcher starts a separate hidden STA PowerShell process and writes logs under .cache/. Verify its rendered marker before claiming delivery; do not wait for dismissal.
- No sound, account-based/ChatGPT/email/mobile notifications, or auto-dismiss timer. Close with the button, X, or Escape while the popup is focused.
- If the host terminates background helpers, use the available authorized background execution mechanism. Do not launch duplicates without checking the previous process/logs.
- Begin the final response with explicit completion status and relevant verification or preview links.
