# 🚀 Quick Setup Guide

## Prerequisites

Ensure you have the following installed:
- **Node.js** 18 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/todomvc-playwright-framework.git
cd todomvc-playwright-framework
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Playwright test runner
- TypeScript compiler
- ESLint and other dev tools

### 3. Install Playwright Browsers

```bash
npx playwright install
```

This downloads the browser binaries needed for testing.

### 4. Configure Environment (Optional)

```bash
cp .env.example .env
```

Edit `.env` if you want to customize:
- Base URL
- Timeouts
- Browser settings

### 5. Verify Installation

Run the TypeScript compiler check:

```bash
npx tsc --noEmit
```

Should complete without errors (warnings are okay).

### 6. Run Tests

```bash
npm test
```

This will:
- Run all test suites
- Generate HTML report
- Create test results

### 7. View Test Report

```bash
npm run test:report
```

Opens the HTML report in your browser.

## VS Code Setup (Recommended)

### Install Extensions

1. **Playwright Test for VSCode**
   - ID: `ms-playwright.playwright`
   - Provides test explorer and debugging

2. **ESLint**
   - ID: `dbaeumer.vscode-eslint`
   - Shows linting errors inline

### Configure VS Code

Create `.vscode/settings.json`:

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "eslint.validate": ["typescript"]
}
```

## Available Commands

```bash
# Run all tests
npm test

# Run specific tests
npm test -- tests/todos/todos.spec.ts

# Run in headed mode (see browser)
npm run test:headed

# Run in debug mode
npm run test:debug

# Run in UI mode (interactive)
npm run test:ui

# Run specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# Show test report
npm run test:report

# Generate test code
npm run test:codegen

# TypeScript type check
npx tsc --noEmit
```

## Troubleshooting

### Issue: npm install fails

**Solution**: Clear npm cache and retry
```bash
npm cache clean --force
npm install
```

### Issue: Playwright browsers not found

**Solution**: Reinstall browsers
```bash
npx playwright install --force
```

### Issue: Tests fail with timeout

**Solution**: Increase timeout in `playwright.config.ts`:
```typescript
use: {
  actionTimeout: 60000,
  navigationTimeout: 120000,
}
```

### Issue: TypeScript errors in IDE

**Solution**: Reload VS Code window
```
Ctrl+Shift+P → "Reload Window"
```

## Next Steps

1. ✅ Read [ONBOARDING.md](ONBOARDING.md) for framework guide
2. ✅ Explore [tests/todos/todos.spec.ts](tests/todos/todos.spec.ts) for examples
3. ✅ Review [pages/README.md](pages/README.md) for POM architecture
4. ✅ Write your first test!

## Getting Help

- 📖 Check [README.md](README.md) for framework overview
- 🎓 Read [ONBOARDING.md](ONBOARDING.md) for detailed guide
- 🏗️ See [ARCHITECTURE.md](ARCHITECTURE.md) for design details
- 🔧 Review [Playwright Docs](https://playwright.dev/)

## Success Checklist

- [ ] Node.js 18+ installed
- [ ] Repository cloned
- [ ] Dependencies installed (`npm install`)
- [ ] Browsers installed (`npx playwright install`)
- [ ] Tests run successfully (`npm test`)
- [ ] Report viewed (`npm run test:report`)
- [ ] VS Code extensions installed (optional)

---

**You're all set! Happy testing! 🎉**
