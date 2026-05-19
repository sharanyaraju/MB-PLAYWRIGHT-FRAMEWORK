# Framework Design Decisions and Assumptions

## Design Decisions

### Playwright

Playwright was selected because it provides:

- Fast browser automation
- Cross-browser support
- Auto-waiting
- Network/API validation
- Screenshots and tracing support

### TypeScript

TypeScript was used for:

- Type safety
- Better maintainability
- Better IDE support
- Cleaner framework structure

### Cucumber BDD

Cucumber was used to make test cases readable for both technical and non-technical reviewers.

### Page Object Model

Page Object Model was used to separate:

- Locators
- Page actions
- Assertions
- Step definitions

This improves reusability and maintainability.

### Allure Reporting

Allure was added to provide:

- Test execution summary
- Failure evidence
- Screenshots
- Suite-level visibility

---

## Project Structure

- `features` contains BDD scenarios
- `steps` contains step definitions
- `pages` contains Page Object classes
- `utils` contains hooks and world setup
- `config` contains environment configuration
- `reports` contains execution outputs

---

## Locator Strategy

Preferred locator priority:

1. Role-based locators
2. Text locators
3. ARIA attributes
4. Stable CSS attributes
5. XPath only when necessary

---

## Assumptions

- Application base URL is https://mb.io/en-AE
- Market data is dynamic
- Exact price validation is not performed
- External links may open in a new tab
- Download app redirection may depend on user agent/device
- Real trading or payment execution is not performed
- Test environment is accessible during execution
- UI classes may be dynamic due to frontend styling
