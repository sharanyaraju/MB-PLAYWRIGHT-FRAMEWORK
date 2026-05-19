# Release Readiness Checklist

## Functional Readiness

| Check | Status |
|------|--------|
| Top navigation items are visible | Pending/Pass/Fail |
| Navigation links redirect correctly | Pending/Pass/Fail |
| Spot market section is visible | Pending/Pass/Fail |
| Trading pair table loads data | Pending/Pass/Fail |
| Category tabs are visible | Pending/Pass/Fail |
| Market sentiment widget displays score and label | Pending/Pass/Fail |
| Marketing banners are visible | Pending/Pass/Fail |
| Download app link redirects correctly | Pending/Pass/Fail |

---

## Regression Readiness

| Check | Status |
|------|--------|
| Smoke suite executed | Pending/Pass/Fail |
| Regression suite executed | Pending/Pass/Fail |
| Failed tests analyzed | Pending/Pass/Fail |
| Critical defects retested | Pending/Pass/Fail |
| No blocker defects open | Pending/Pass/Fail |
| No critical defects open | Pending/Pass/Fail |

---

## Cross-Browser Readiness

| Browser | Status |
|--------|--------|
| Chromium | Pending/Pass/Fail |
| Firefox | Pending/Pass/Fail |
| WebKit | Pending/Pass/Fail |

---

## Mobile Readiness

| Check | Status |
|------|--------|
| Mobile viewport tested | Pending/Pass/Fail |
| Mobile menu is visible | Pending/Pass/Fail |
| Desktop navigation hidden on mobile | Pending/Pass/Fail |
| Key content visible on mobile | Pending/Pass/Fail |

---

## Reporting Readiness

| Check | Status |
|------|--------|
| Cucumber HTML report generated | Pending/Pass/Fail |
| Allure report generated | Pending/Pass/Fail |
| Screenshots captured for failures | Pending/Pass/Fail |
| Execution evidence available | Pending/Pass/Fail |

---

## CI/CD Readiness

| Check | Status |
|------|--------|
| Tests executable through single command | Pending/Pass/Fail |
| GitHub Actions workflow added | Pending/Pass/Fail |
| Dependencies installed through npm ci | Pending/Pass/Fail |
| Playwright browsers installed in pipeline | Pending/Pass/Fail |
| Reports uploaded as artifacts | Pending/Pass/Fail |

---

## Final Recommendation

Release should proceed only if:

- Smoke tests pass
- Critical regression tests pass
- No blocker or critical defects are open
- Cross-browser execution is completed
- Reports and evidence are available
- Known risks are accepted by stakeholders
