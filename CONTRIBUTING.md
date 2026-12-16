# Contributing

Contributions that keep FocusMetamorphosis calm, focused, and well-tested are welcome.

## Development Workflow

1. Fork the repository and create a branch from `main`.
2. Install pinned dependencies and verify the baseline:
   ```sh
   npm ci
   npm run lint
   npm test
   npm run build
   ```
3. Follow a test-first workflow for fixes and features in `tests/`.
4. Keep UI changes aligned with the quiet botanical palette and accessible keyboard focus rules in `src/styles.css`.
5. Open a pull request describing the change and test results.
