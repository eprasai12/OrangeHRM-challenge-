# OrangeHRM Playwright Testing Framework

## Overview
This project is an automated testing framework for the OrangeHRM application using Playwright and TypeScript. It provides end-to-end testing capabilities for core HR functionalities like login, employee management, and session handling.

## Tech Stack
- **Playwright**: For browser automation and end-to-end testing
- **TypeScript**: For type-safe test scripts
- **Node.js**: Runtime environment
- **Page Object Model**: For maintainable and reusable test code

## Project Structure
```
src/
├── data/          # Test data files
├── pages/         # Page Object Model classes
│   ├── loginPage.ts
│   ├── AddEmployeePage.ts
│   └── ...
├── reporting/     # Test reports (generated)
├── tests/         # Test specifications
│   ├── login.spec.ts
│   ├── addEmployee.spec.ts
│   ├── logout.spec.js
│   └── example.spec.ts
```

## Configuration
- `playwright.config.ts`: Main Playwright configuration
  - Base URL: https://opensource-demo.orangehrmlive.com
  - Browser settings: Chromium, Firefox, WebKit
  - Test retries, parallel execution
  - HTML reports with timestamped folders in `src/reporting/`
- `package.json`: Dependencies and scripts

## Test Data
Test data is stored in `src/data/`:
- `testData.ts`: Login credentials
- `EmployeeData.ts`: Employee information for tests

## Page Objects
Reusable page classes in `src/pages/`:
- `LoginPage`: Handles login functionality
- `PIMPage`: PIM module navigation
- `AddEmployeePage`: Employee creation
- `EmployeeListPage`: Employee search/verification
- `DashboardPage`: Dashboard interactions

## Running Tests

### Prerequisites
- Node.js installed
- Dependencies: `npm install`

### Commands
- `npm run test`: Run all tests
- `npm run test:headed`: Run tests with visible browser
- `npm run test:debug`: Debug mode
- `npm run test:ui`: Playwright UI mode
- `npm run test:login`: Run login tests only
- `npm run test:addEmployee`: Run add employee tests only
- `npm run test:logout`: Run logout tests only
- `npm run report`: View latest test report

### Test Execution
Tests run in parallel by default, with retries on CI. Reports are generated in timestamped folders under `src/reporting/`.

## Test Scenarios
1. **Login Tests** (`login.spec.ts`): Valid/invalid login attempts
2. **Add Employee** (`addEmployee.spec.ts`): Create new employees via PIM
3. **Logout** (`logout.spec.js`): Session handling and logout verification

## Best Practices
- Page Object Model for maintainable code
- Dynamic waits for stable page loading
- Data-driven testing with external data files
- Comprehensive reporting with screenshots/videos on failure
- Parallel test execution for faster runs

## Contributing
1. Follow Page Object Model pattern
2. Add new page classes for new functionalities
3. Update test data in `src/data/`
4. Add corresponding npm scripts for new test files
5. Ensure tests pass in all browsers

## Reports
HTML reports are automatically generated after each test run in `src/reporting/YYYY/MM/DD-HH-MM-SS/` format. Use `npm run report` to view the latest report.