# OpenUI Design Kit

A small, dependency-free collection of reusable web interface primitives for designers, developers and students.

**Version 0.1.0 — early-stage starter.** This repository is a first release, not an established community or production-certified design system. No adoption metrics or external contributions are claimed.

## Preview

Open `index.html` in a modern browser. No build tools, backend, account or network connection are required. For a local web server, run `python -m http.server 8000` in the project directory and visit http://localhost:8000.

The gallery includes theme switching, buttons (primary/secondary/ghost/disabled), cards, badges, alerts, labeled email/select/checkbox fields, form validation, native disclosure and a native modal dialog. The form is a demo and never sends data.

## Use in your project

Copy `css/tokens.css` and `css/openui.css` into your project and import them in that order.

```html
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/openui.css">
<button class="ui-button" type="button">Continue</button>
```

Use `data-theme="dark"` on your document's HTML element for dark mode, or omit it to follow the system setting. The demo script adds a persistent toggle when browser storage is available. The script is specific to the gallery; reuse or adapt its behavior for your own markup rather than expecting it to initialize arbitrary components.

### Component patterns

| Component | HTML | Classes |
| --- | --- | --- |
| Button | button or link with a real destination | ui-button, ui-button--secondary, ui-button--ghost |
| Card | article or div | ui-card |
| Input/select | input, select with a visible label | ui-input, ui-field |
| Checkbox | input type=checkbox inside a label | ui-check |
| Badge | span | ui-badge, ui-badge--success |
| Alert | div, with text identifying the status | ui-alert, ui-alert--success, ui-alert--danger |
| Disclosure | details with summary | ui-details |
| Dialog | dialog with accessible name and close controls | ui-dialog |

Use native elements whenever possible. Add a live region (such as role=status) when a status message changes dynamically. See the working examples in index.html.

## Customize design tokens

`tokens/tokens.json` is the source of truth for color palettes, type, spacing, corner radii and shadows. It is a simple custom JSON format, not a Figma import or Design Tokens Community Group schema.

Edit the JSON and run `npm run tokens` (Node.js 18+). This regenerates the CSS custom properties in `css/tokens.css`. Keep generated CSS committed so the kit works without installing anything.

## File structure

- `index.html` — interactive gallery and examples
- `css/tokens.css` — generated light and dark theme variables
- `css/openui.css` — reusable component styles
- `css/demo.css` — gallery-specific layout
- `js/openui.js` — gallery interaction logic
- `tokens/tokens.json` — editable tokens
- `tests/` — generation, unit and browser tests
- `.github/workflows/test.yml` — GitHub Actions test workflow

## Accessibility

The kit uses semantic elements, labeled fields, visible focus indicators, status messages, reduced-motion support, and responsive layouts. Color pair tests target WCAG AA contrast thresholds (4.5:1 for normal text, 3:1 for tested controls/focus against surfaces). Native details and dialog are intended to support keyboard interaction. Do not interpret these checks as a full WCAG conformance audit: test your actual implementation with keyboard navigation, zoom, screen readers and multiple browsers.

## Testing

```sh
npm test
npm install
npx playwright install chromium
npm run test:browser
```

The first command uses Node's built-in test runner and requires no packages. Browser tests require the Playwright development dependency and Chromium. Optionally set CHROMIUM_PATH to a compatible installed Chromium executable.

Initial build verification: all nine unit tests (contrast and interaction logic) passed, token output matched the source, and JavaScript syntax was checked. The real-browser test suite is included but was not executed successfully in the build environment because Chromium was unavailable. The included workflow can run it when enabled on GitHub; inspect the Actions results rather than assuming success.

## Publish a live preview (optional)

Enable GitHub Pages for the main branch, root folder, in your repository settings. The demo is a static site.

## Roadmap

- Verify behavior across browsers and assistive technologies.
- Improve documentation and add standalone usage examples.
- Add community-requested components and test their accessibility.

These are proposed tasks, not delivered features.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for a lightweight contribution workflow. Suggestions, documentation improvements, bug reports and accessible component examples are welcome.

## License

MIT. See [LICENSE](LICENSE).
