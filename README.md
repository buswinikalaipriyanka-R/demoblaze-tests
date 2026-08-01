# Demoblaze Test Automation Suite 🎭

## About This Project
End-to-end test automation suite for Demoblaze e-commerce website using Playwright and TypeScript.

## Tech Stack
- **Tool:** Playwright
- **Language:** TypeScript
- **Browsers:** Chrome, Firefox, Safari
- **Pattern:** Page Object Model (POM)

## Project Structure
- pages/LoginPage.ts
- pages/HomePage.ts
- pages/ProductPage.ts
- pages/CartPage.ts
- tests/login.spec.ts
- tests/home.spec.ts
- tests/product.spec.ts
- tests/cart.spec.ts
- playwright.config.ts

## Test Coverage
- Login Tests (Valid, Invalid, Empty fields)
- Home Page Tests (Title, Products, Navigation)
- Product Tests (Title, Add to cart)
- Cart Tests (Verify item, Place order)

## How to Run Tests

Install dependencies:
npm install

Install browsers:
npx playwright install

Run all tests:
npx playwright test

View HTML report:
npx playwright show-report

## Test Results
- Total Tests: 30
- Passed: 30
- Failed: 0
- Browsers: 3 (Chrome, Firefox, Safari)