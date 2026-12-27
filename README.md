# e2e-playwright-typescript

End-to-end test suite for saucedemo.com. TypeScript, Playwright, CI across Chromium, Firefox, and WebKit.

Latest Test Status: 

[![Playwright Tests](https://github.com/CyberfoxStudios/e2e-playwright-typescript/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/CyberfoxStudios/e2e-playwright-typescript/actions/workflows/playwright.yml)

## Running the Tests
Tests require Node v20+.

Setup - Install packages and browsers:
```bash
npm ci
npx playwright install
```

Run tests:
```bash
npm test
```