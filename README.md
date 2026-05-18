# MB.IO Playwright Automation Framework

## Overview

This project is an end-to-end UI automation framework built for the **mb.io** trading platform using:

- Playwright
- TypeScript
- Cucumber (BDD)
- Page Object Model (POM)
- Allure Reporting

The framework validates the core functionalities of the application, including:

- Navigation & Layout
- Spot Market Trading Functionality
- Content & Links Validation
- Negative & Edge Case Scenarios

---

# Tech Stack

| Tool | Purpose |
|------|----------|
| Playwright | Browser automation |
| TypeScript | Programming language |
| Cucumber | BDD framework |
| Allure | Reporting |
| Node.js | Runtime environment |

---

# Project Structure

```text
mb-playwright-framework/
│
├── src/
│   ├── config/
│   │   └── config.ts
│   │
│   ├── features/
│   │   ├── NavigationandLayout.feature
│   │   ├── SpotMarket.feature
│   │   └── ContentsandLink.feature
│   │
│   ├── pages/
│   │   ├── BasePage.ts
│   │   ├── HomePage.ts
│   │   └── ExplorePage.ts
│   │
│   ├── steps/
│   │   ├── NavigationandLayout.steps.ts
│   │   ├── SpotMarket.step.ts
│   │   └── ContentsandLink.steps.ts
│   │
│   └── utils/
│       ├── hooks.ts
│       └── world.ts
│
├── reports/
│   ├── allure-results/
│   ├── allure-report/
│   └── screenshots/
│
├── cucumber.json
├── tsconfig.json
├── package.json
└── README.md
```

---

# Framework Design

## Page Object Model (POM)

The framework follows the **Page Object Model** design pattern to improve:

- Reusability
- Maintainability
- Scalability
- Readability

Each page object contains:

- Locators
- Page Actions
- Assertions

---

# Implemented Test Scenarios

## 1. Navigation & Layout

- Top navigation renders correctly
- Navigation links redirect properly
- Desktop viewport validation

## 2. Spot Market Trading Functionality

- Spot market section visibility
- Trading pair table validation
- Category tab validation
- Market sentiment validation
- Trading row data validation

## 3. Content & Links

- Marketing banner visibility
- CTA validation
- App Store / Play Store redirect validation
- Broken link detection
- Mobile viewport regression

---

# Reporting

## Cucumber HTML Report

Generated under:

```text
reports/cucumber-report.html
```

## Allure Report

Generated under:

```text
reports/allure-report
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

## Install Dependencies

```bash
npm install
```

## Install Playwright Browsers

```bash
npx playwright install
```

---

# Running Tests

## Run Complete Test Suite

```bash
npm test
```

## Run Single Feature

```bash
npx cucumber-js src/features/SpotMarket.feature -c cucumber.json
```

## Run Tests Using Tags

```bash
npx cucumber-js -c cucumber.json --tags "@smoke"
```

---

# Cross Browser Execution

The framework supports:

- Chromium
- Firefox
- WebKit

## Run Cross Browser Tests

```bash
npm run test:cross-browser
```

---

# Allure Reporting

## Generate Report

```bash
npm run allure:generate
```

## Open Report

```bash
npm run allure:open
```

## Generate & Open Report

```bash
npm run allure:report
```

---

# Cleaning Reports

```bash
npm run clean
```

---

# Parallel Execution

Framework supports parallel execution through Cucumber configuration.

Example:

```json
"parallel": 2
```

---

# Mobile Testing

The framework supports responsive testing using viewport configurations.

Example:

```ts
await page.setViewportSize({
    width: 390,
    height: 844
});
```

---

# CI/CD Ready

The framework is compatible with:

- GitHub Actions
- Jenkins
- Azure DevOps

Future CI/CD enhancements may include:

- Automated pipeline execution
- Parallel cloud execution
- Docker integration

---

# Future Enhancements

- Playwright trace integration
- API + UI hybrid validation
- Cross-browser execution improvements
- Data-driven testing
- Visual regression testing
- Docker support
- Cloud execution support

---

# Author

**Sharanya Raju**  
QA Automation Engineer
