# Playwright Dashboard & Data Testing Suite (TypeScript)

This project is a **data-focused UI automation suite** built with **Playwright** and **TypeScript**, designed to validate complex table interactions commonly found in dashboards and enterprise applications.

---

## Tech Stack

- Playwright Test
- TypeScript
- Node.js

---

## 📁 Project Structure
- pages/ # Dashboard page object (table interactions)
- tests/ # Data-driven UI test cases


---

## Features

### Data Validation
- Verify table loads correctly
- Validate presence of dynamic data rows

### Search & Filtering
- Validate table filtering functionality
- Ensure search results contain expected data

### Sorting Validation
- Verify column sorting behavior
- Handle both ascending and descending states
- Validate UI data against programmatically sorted values

---

## Test Coverage

This project includes:

- Table load validation
- Data presence checks
- Search/filter functionality
- Sorting validation for table columns

---

## Design Approach

### Page Object Model (POM)
Encapsulates dashboard interactions such as:
- retrieving table rows
- extracting column values
- performing sorting and filtering actions

### Data-Driven Assertions
Instead of simple UI checks, this project:
- extracts real table data
- performs logical validation (sorting, filtering)
- compares UI results with computed expectations

---

## How to Run This Project

### 1. Install dependencies
npm install
### 2. Install browsers
npx playwright install chromium firefox
### 3. Run tests
npx playwright test
### 4. View report
npx playwright show-report

---

## Test Application
This project uses:
https://datatables.net/examples/basic_init/zero_configuration.html

---

## Key Highlights
- Demonstrates testing of data-heavy UI components
- Validates real business logic, not just UI elements
- Handles UI inconsistencies such as dynamic sorting behavior
- Reflects real-world QA challenges in dashboard testing

---

## Author
Built by Dotun Akinlabi
QA Engineer | Automation Tester | Focused on building scalable and reliable test frameworks

---

## Notes
- This project focuses on dashboard and data validation scenarios
- Designed as part of a QA automation portfolio to demonstrate advanced UI testing techniques
