# Contributing to OpenUI

Thanks for considering a contribution. This is a small early-stage project; meaningful design, code, documentation and accessibility feedback are welcome.

1. Search issues for related work or open an issue describing the problem, context and proposed change.
2. Fork the repository, clone your fork and create a descriptive branch.
3. Make a focused change. Keep demo assets dependency-free. Do not add third-party assets without permission and appropriate attribution.
4. For token changes, edit tokens/tokens.json and run npm run tokens.
5. Run npm test. For interactive changes, install the development tools and run npm run test:browser if possible. Report checks you could not perform.
6. Open a pull request with a concise description, screenshots for visual changes, accessibility considerations and test results.

## Design and accessibility checklist

- Use native HTML controls and semantic landmarks.
- Provide visible labels, keyboard focus, understandable errors and accessible names.
- Never rely on color alone to communicate meaning.
- Check both color themes, small viewports, zoom and keyboard operation.
- Preserve reduced-motion preferences.
- Avoid needless runtime dependencies.
- Document new classes and behavior.

By submitting a contribution, you agree that it may be distributed under the repository's MIT license. Be respectful and constructive. Do not include personal information, credentials, or proprietary resources in issues or pull requests.
