# Risk Matrix

| Risk ID | Risk Area | Description | Impact | Probability | Severity | Mitigation |
|--------|-----------|-------------|--------|-------------|----------|------------|
| R1 | Navigation | Navigation links may redirect incorrectly | Medium | Medium | Medium | Validate all navigation links and URL patterns |
| R2 | Broken Links | Links may return 404 or 500 errors | High | Medium | High | Add HTTP status checks |
| R3 | Spot Market Data | Trading data may not load or may show empty rows | High | Medium | High | Validate row count and required fields |
| R4 | Dynamic Data | Prices and sentiment values change frequently | Medium | High | Medium | Validate format/presence instead of exact values |
| R5 | Mobile Layout | Navigation may break at mobile breakpoint | Medium | Medium | Medium | Add mobile viewport tests |
| R6 | Cross-Browser | UI may differ across browsers | High | Medium | High | Execute Chromium, Firefox, and WebKit tests |
| R7 | External Links | App Store or Play Store links may fail | Medium | Medium | Medium | Validate redirect domains |
| R8 | Flaky Tests | Dynamic content may cause intermittent failures | Medium | Medium | Medium | Use stable locators and auto-waits |
| R9 | Reporting Gaps | Reports may not capture enough evidence | Medium | Low | Medium | Generate Allure, Cucumber reports, and screenshots |
| R10 | CI Failure | Tests may fail in CI due to setup issues | Medium | Medium | Medium | Add GitHub Actions workflow |
| R11 | Selector Instability | CSS classes may change often | Medium | Medium | Medium | Prefer role, text, aria, and data-testid selectors |
| R12 | Environment Issue | Wrong BASE_URL may be used | Medium | Low | Medium | Centralize config and log active base URL |

---

## High Priority Risks

- Spot market data not loading
- Broken navigation/external links
- Cross-browser failures

## Medium Priority Risks

- Mobile layout issues
- Dynamic data validation challenges
- Test flakiness

## Low Priority Risks

- Minor report formatting gaps
- Minor UI alignment issues
