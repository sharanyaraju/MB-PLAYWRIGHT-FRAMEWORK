# Test Plan – MB.IO Automation Framework

## 1. Objective

The objective of this test plan is to validate the core functionality, navigation, content, responsiveness, and critical UI flows of the MB.IO web application using a Playwright + TypeScript + Cucumber automation framework.

---

## 2. Scope

### In Scope

- Navigation and layout validation
- Spot market section validation
- Trading pair table validation
- Category tab validation
- Market sentiment validation
- Marketing banner validation
- App Store / Play Store redirect validation
- Broken link detection
- Mobile viewport regression
- Cross-browser execution

### Out of Scope

- Real trading execution
- Payment processing
- Backend financial settlement validation
- Full security penetration testing
- Load and stress testing
- Production data validation

---

## 3. Test Approach

The framework follows:

- BDD using Cucumber feature files
- Playwright for browser automation
- TypeScript for implementation
- Page Object Model for maintainability
- Risk-based test prioritization
- Allure and Cucumber HTML reporting

---

## 4. Test Types

### Functional Testing

- Top navigation visibility
- Navigation redirection
- Spot market content
- Trading pair table data
- Category tabs
- CTA buttons and links

### UI and Layout Testing

- Desktop navigation layout
- Mobile navigation behavior
- Important section visibility

### Link Validation

- Navigation URLs
- External links
- Download app links
- HTTP status validation

### Cross-Browser Testing

Supported browsers:

- Chromium
- Firefox
- WebKit

---

## 5. Test Environment

| Item | Details |
|------|---------|
| Application | MB.IO |
| Base URL | https://mb.io/en-AE |
| Automation Tool | Playwright |
| Language | TypeScript |
| BDD Tool | Cucumber |
| Reports | Cucumber HTML, Allure |
| Browsers | Chromium, Firefox, WebKit |

---

## 6. Entry Criteria

Testing can start when:

- Application URL is accessible
- Test environment is stable
- Required browsers are installed
- Feature files and step definitions are ready
- Test data is available
- Build is deployed

---

## 7. Exit Criteria

Testing is complete when:

- Smoke tests pass
- Critical regression tests pass
- No blocker or critical defects remain
- Reports are generated
- Cross-browser evidence is available
- Known risks are documented
- Release readiness checklist is reviewed

---

## 8. Deliverables

- GitHub repository
- README file
- Cucumber feature files
- Page Object classes
- Step definitions
- Allure report
- Cucumber HTML report
- Screenshots on failure
- Test plan
- Release readiness checklist
- Risk matrix
- QA strategy response

---

## 9. Assumptions

- Base URL is https://mb.io/en-AE
- Market data is dynamic and may change during execution
- Exact price validation is not performed
- External links may open in a new tab
- Real financial transactions are not executed
- UI selectors may require maintenance if application markup changes
