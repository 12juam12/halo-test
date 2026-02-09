# Halo Test Automation Framework

Professional test automation framework for Mercado Libre Argentina using WebDriverIO 8, Cucumber BDD, and TypeScript.

## Features

- **BDD Approach**: Cucumber with Gherkin syntax for readable test scenarios
- **Page Object Model**: Clean separation between test logic and page elements
- **TypeScript**: Type-safe code with modern ES2022 features
- **Allure Reports**: Beautiful visual test reports with screenshots
- **2FA Authentication**: Automated TOTP token generation using `otplib` (RFC 6238)
- **Environment Configuration**: Secure credential management with `.env`
- **100% Test Success Rate**: 4 test scenarios with 28 steps passing across 4 suites
- **Smart Selector Strategy**: Dynamic element handling with text-based and positional selectors

## Test Coverage

### Automated Scenarios

#### Independent Scenarios (No Login Required)
- **Search (BUS001 - 6 steps)**: Product search with autocomplete suggestions - 100% passing
- **Product Detail (DET001 - 7 steps)**: View product information, pricing, and buy button - 100% passing  
- **Filters (FIL001 - 6 steps)**: Apply condition filter (New products) - 100% passing

#### Authentication Scenario
- **Login with 2FA (LOG001 - 9 steps)**: Complete authentication flow with Google Authenticator TOTP - 100% passing

**Note on CAPTCHA**: The login test may occasionally encounter CAPTCHA challenges. In production environments, this is typically resolved by:
- Disabling CAPTCHA in QA environments
- Using paid CAPTCHA solving services (2Captcha, Anti-Captcha)
- Implementing testing bypass tokens

For this demonstration, most tests run without login to ensure consistent execution.

### Test Case Documentation
Complete test case matrix available: [Google Sheets](https://docs.google.com/spreadsheets/d/1z_54tIb8uKef-Qcy8jo7olRU-UZT7oTthSruLFfyU-Q/edit?gid=0#gid=0)

## Prerequisites

- Node.js 18+ and npm
- Google Chrome browser
- Git

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the root directory:

```env
BASE_URL=https://www.mercadolibre.com.ar
LOGIN_EMAIL=your-email@example.com
LOGIN_PASSWORD=your-password
TOTP_SECRET=your-google-authenticator-secret
```

### Obtaining TOTP Secret

1. Enable Google Authenticator on your Mercado Libre account
2. When setting up, use the manual entry option to view the secret key
3. Store this secret in the `TOTP_SECRET` environment variable

### Generate Test Token

To verify your TOTP secret is working:

```bash
npm run generate-token
```

This will output a valid 6-digit code you can compare with your authenticator app.

## Test Execution

### Run All Tests
```bash
npm test
```

This executes all 4 test scenarios (28 steps total) and generates Allure results.

### Generate and View Allure Report
```bash
npm run report
```

This will generate and automatically open the Allure report in your browser showing detailed test execution results with screenshots.

## Project Structure

```
halo-test/
├── features/                  # Cucumber feature files
│   ├── login.feature
│   ├── search.feature
│   ├── product-detail.feature
│   └── filters.feature
├── step-definitions/          # Step implementation
│   ├── login.steps.ts
│   ├── search.steps.ts
│   ├── detail.steps.ts
│   └── filter.steps.ts
├── pages/                     # Page Object Model
│   ├── base.page.ts          # Base page with common methods
│   ├── login.page.ts
│   ├── home.page.ts
│   ├── search-results.page.ts
│   └── product-detail.page.ts
├── support/                   # Test helpers
│   ├── hooks.ts              # Cucumber hooks
│   └── world.ts              # Test context
├── utils/                     # Utilities
│   ├── totp.helper.ts        # 2FA token generation
│   ├── generate-token.ts     # Manual token script
│   └── search.helper.ts      # Search helpers
├── data/                      # Test data
│   └── testData.json
├── config/                    # Configuration
│   └── wdio.conf.ts          # WebDriverIO config
├── allure-results/            # Test results (generated)
├── allure-report/             # HTML reports (generated)
├── .env                       # Environment variables (not in git)
├── .gitignore
├── package.json
├── tsconfig.json
├── README.md
└── TECHNICAL_DECISIONS.md     # Architecture documentation
```

## Key Technologies

### Core Framework
- **WebDriverIO 8.28.0**: Modern browser automation with async/await
- **Cucumber 8.10.1**: BDD test framework
- **TypeScript 5.3.3**: Static typing and ES2022 features
- **Allure Reporter 2.25.0**: Rich HTML test reports

### Security & Authentication
- **otplib 12.0.1**: TOTP token generation for 2FA
- **dotenv 16.4.1**: Environment variable management

### Design Patterns
- **Page Object Model**: Encapsulation of page elements and actions
- **Singleton Pattern**: Single instance of each page object
- **Base Page Pattern**: Inherited common methods (click, setText, etc.)
- **Cucumber World**: Shared state between steps