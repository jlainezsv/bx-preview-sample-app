# Studio Board development guide

## Scope

- Work only in this standalone sample application.
- Do not add bxPreview, `bxpreview.json`, a database, external APIs, authentication, production services, or deployment/package workflows.
- Keep content fictional and local.

## Implementation

- Use native BoxLang syntax for ColdBox handlers, models and configuration.
- Reuse the main layout and partials; keep shared visual patterns in reusable SCSS components.
- Keep mock data in `content/*.json`, with dates represented as relative day/hour offsets where practical.
- Keep dependencies explicitly pinned and update lock files with dependency changes.
- Keep browser-only mock interactions lightweight and non-persistent.

## Validation

- For UI changes, start MiniServer and validate the affected routes with bxPlaywright.
- Check desktop and mobile layouts, browser console errors, navigation and interaction behavior.
- Capture screenshots and record actual PASS, FAIL or BLOCKED results under `docs/validation/`.
- Never report a check as passed unless it was run.
