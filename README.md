# TransportGo HTML migration fixture

A small, self-contained static HTML/CSS/JavaScript project intended as a repeatable source fixture for testing the HTML-to-Next.js migration workflow. It has no build system or package dependencies.

## Contents

- `index.html` — semantic landing page with navigation, services, steps, about, and booking sections.
- `css/styles.css` — responsive layout, reusable styles, accessible focus states, and reduced-motion handling.
- `js/main.js` — mobile navigation, booking form validation/demo response, pickup-date minimum, and dynamic footer year.

## Expected migration behavior

- Recreate the page with the Next.js App Router and TypeScript when the target is empty.
- Preserve the visible content, responsive navigation, anchor links, form validation, and demo submission response.
- Keep the form clearly non-production: it must not claim to send a real booking.
- Preserve accessibility semantics, labels, keyboard focus, and status announcements.
- Do not copy the Google Fonts import if external network access is unavailable; use a suitable local/system fallback instead.
- Do not add a backend, authentication, payment flow, or external integration.
- Let the migration agent discover the source structure and make a target-specific plan rather than assuming fixed output files.

## Workflow test input template

Publish this folder as a source repository the SenzAI GitHub tools can access, then substitute its actual URL and branch. Use an empty target repository and a separate migration branch. Never use these placeholder URLs as real inputs.

```json
{
  "source_url": "<accessible-source-repository-url>",
  "source_branch": "main",
  "target_url": "<empty-target-repository-url>",
  "target_branch": "migration-nextjs",
  "delivery_mode": "validation_only",
  "requirements": null
}
```

Expected workflow behavior: inspect source and target; default to Next.js App Router; detect target language/package-manager conventions (use TypeScript and npm for a genuinely empty target if that is the configured default); propose and implement the migration only according to the configured delivery mode; report build/lint/test status as unverified when no runner or CI-check reader is available.
