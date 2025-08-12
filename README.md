# react-ts-tech-test

This is Convex React TypeScript Tech Test.

![Preview of Frontend](public/preview.png)

## Requirements

Before you begin, ensure you have the following installed:

- **[Node.js](https://nodejs.org/)** (v16 or later recommended)
- **npm** (v8 or later recommended — comes with Node.js)
- Access to the internet (to fetch data from the [Food Standards Agency API](http://api.ratings.food.gov.uk/))
- A suitable development environment (e.g., [VS Code](https://code.visualstudio.com/))

## 🚀 Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/react-ts-tech-test.git
cd react-ts-tech-test
```

### 2️⃣ Install dependencies
```bash
npm install
```
This will install all dependencies listed in package.json, including React, TypeScript, and testing libraries.

## 🖥 Running the Application
To start the app in development mode with hot reloading:
```bash
npm start
```
The application will open automatically at http://localhost:3000/.
Any changes you make to the source code will automatically reload the browser.

## 🏗 Building for Production
To create an optimized production build:

```bash
npm run build
```

## 🧪 Unit & Snapshot Tests (Jest + RTL)
This project uses Jest and React Testing Library for unit and snapshot tests.

### Run all tests
```bash
npm test
```
Runs tests in watch mode (press q to quit, a to run all, etc.).

### Run a specific test file
```bash
npm test -- EstablishmentsTableRow.test.tsx
```

### Update snapshots
```bash
npm test -- -u
```
This will update Jest snapshots when intentional UI changes are made.

## 🧭 E2E Tests (Cypress)

You can run it in two ways:

### Interactive mode (Cypress Test Runner UI)
```bash
npm run cypress:open
```
Opens Cypress's UI so you can select and run E2E tests interactively.

### Headless mode (CI-friendly)
```bash
npm run cypress
```
Runs all Cypress specs in the terminal without opening the UI.
>Tip: Before running Cypress tests, ensure the app is running (npm start) or configure your specs to launch/start the app automatically.


## 🌐 API
The app fetches data from the Food Standards Agency API:

- Base URL: http://api.ratings.food.gov.uk/
- Headers: { "x-api-version": "2" }

⚠️ Note: The API must be accessible from your network; CORS issues may occur if running directly in the browser without a proxy.

## 🧩 Project Structure
```php
src/
  api/                 # API functions and TypeScript types
  components/          # React components
    __tests__/         # Unit and snapshot test files
  context/             # Favourites context provider
  mappers/             # TypeScript utility mappers
  models/              # TypeScript model interfaces
  static/              # Images and assets
  public/
```
