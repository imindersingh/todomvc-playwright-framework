# TodoMVC Playwright TypeScript Testing Framework

[![Playwright](https://img.shields.io/badge/Playwright-1.56.1-45ba4b?logo=playwright)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **A showcase of enterprise-grade test automation architecture** - Built to demonstrate modern testing patterns, maintainable code structure, and professional framework design.

## 🎯 Overview

This is a **production-ready Playwright testing framework** built for the [TodoMVC](https://todomvc.com/) application. It showcases professional-level test automation practices including:

- ✅ **Two-Layer Page Object Model** - Separate locators and actions for maximum maintainability
- ✅ **Type-Safe Testing** - Full TypeScript support with comprehensive type definitions
- ✅ **Custom Fixtures** - Domain-specific test fixtures for reusability
- ✅ **Test Data Factories** - Intelligent test data generation
- ✅ **Multi-Browser Support** - Test across Chrome, Firefox, Safari, and Edge
- ✅ **Comprehensive Coverage** - CRUD operations, filters, edge cases, and UI states

## 🏗️ Architecture

### **Project Structure**

```
todomvc-playwright-framework/
├── 📁 tests/                     # Test specifications
│   ├── 📁 todos/                 # TodoMVC test suites
│   │   └── todos.spec.ts         # Comprehensive test cases
│   ├── global.setup.ts           # Global test setup
│   └── global.teardown.ts        # Global test cleanup
├── 📁 pages/                     # Page Object Model
│   ├── 📁 todo/                  # TodoMVC page objects
│   │   ├── todo-page-locators.ts # Pure element selectors
│   │   └── todo-page-actions.ts  # Business workflows
│   ├── index.ts                  # Page exports
│   └── README.md                 # POM architecture guide
├── 📁 fixtures/                  # Test fixtures
│   ├── todo-fixtures.ts          # Custom TodoMVC fixtures
│   └── index.ts                  # Fixture exports
├── 📁 utils/                     # Utilities and helpers
│   ├── 📁 config/                # Configuration management
│   │   ├── environment-manager.ts
│   │   └── 📁 types/
│   ├── 📁 factories/             # Test data factories
│   │   └── todo-data-factory.ts
│   ├── 📁 types/                 # TypeScript definitions
│   │   └── todo.ts
│   └── index.ts                  # Utility exports
├── 📁 playwright-report/         # HTML test reports
├── 📁 test-results/              # Test execution results
├── .env.example                  # Environment template
├── .gitignore                    # Git ignore rules
├── eslint.config.mts             # ESLint configuration
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies and scripts
```

### **Two-Layer Page Object Model**

```
┌─────────────────┐    ┌─────────────────┐    ┌──────────────────┐
│   Test Layer    │    │   Action Layer  │    │  Locator Layer   │
│                 │    │                 │    │                  │
│ • Test logic    │───▶│ • Business      │───▶│ • Pure selectors │
│ • Assertions    │    │   workflows     │    │ • Element refs   │
│ • Fixtures      │    │ • Validations   │    │ • Dynamic finders│
└─────────────────┘    └─────────────────┘    └──────────────────┘
```

**Benefits:**
- 🔧 **Easy Maintenance**: Update selectors in one place
- ♻️ **High Reusability**: Share actions across tests
- 📖 **Better Readability**: Tests read like business requirements
- 🎯 **Clear Separation**: Concerns are properly isolated

## 🚀 Getting Started

### **Prerequisites**

- Node.js 18+ 
- npm or yarn
- Git

### **Installation**

1. **Clone the repository:**

   ```bash
   git clone <your-repo-url>
   cd todomvc-playwright-framework
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Install Playwright browsers:**

   ```bash
   npx playwright install
   ```

4. **Configure environment (optional):**

   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

### **Running Tests**

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests in UI mode
npm run test:ui

# Run specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# Show test report
npm run test:report
```

## 📝 Test Coverage

### **Test Suites**

1. **Basic CRUD Operations**
   - Adding single and multiple todos
   - Editing todo text
   - Deleting todos
   - Empty todo validation

2. **Todo Status Management**
   - Marking todos as completed
   - Toggling between active and completed
   - Toggle all functionality
   - Active count tracking

3. **Todo Filtering**
   - All todos filter
   - Active todos filter
   - Completed todos filter
   - Filter switching

4. **Bulk Actions**
   - Clear completed todos
   - Clear button visibility

5. **Edge Cases**
   - Special characters in todo text
   - Very long todo text
   - Whitespace trimming
   - Rapid todo additions

6. **UI State Management**
   - Main section visibility
   - Footer visibility
   - Data persistence after reload

## 💡 Usage Examples

### **Simple Test with Fixtures**

```typescript
import { test, expect } from '../fixtures';

test('should add and complete a todo', async ({ todoPage }) => {
  await todoPage.addTodo('Buy milk');
  await todoPage.verifyTodoExists('Buy milk');
  
  await todoPage.toggleTodoByText('Buy milk');
  await todoPage.verifyTodoCompleted('Buy milk');
});
```

### **Test with Data Factory**

```typescript
test('should handle multiple todos', async ({ todoPage, todoFactory }) => {
  const todos = todoFactory.presets.shopping();
  await todoPage.addTodos(todos);
  
  await todoPage.verifyTodoCount(todos.length);
});
```

### **Advanced Test with Direct Locator Access**

```typescript
test('should verify todo styling', async ({ todoPage }) => {
  await todoPage.addTodo('Styled todo');
  
  const locators = todoPage.getLocators();
  const todo = locators.getTodoItemByText('Styled todo');
  
  await expect(todo).toHaveCSS('color', 'rgb(77, 77, 77)');
});
```

## 🎓 Framework Features

### **Custom Fixtures**

The framework extends Playwright's base test with custom fixtures:

```typescript
type TodoFixtures = {
  todoPage: TodoPageActions;    // Pre-configured page actions
  todoFactory: TodoDataFactory; // Test data generator
};
```

### **Test Data Factory**

Generate realistic test data with presets:

```typescript
// Predefined presets
todoFactory.presets.simple();           // Basic todos
todoFactory.presets.shopping();         // Shopping list
todoFactory.presets.work();             // Work tasks
todoFactory.presets.specialCharacters(); // Edge case testing
todoFactory.presets.longText();         // Long text testing

// Custom data
todoFactory.createTodos(5);             // 5 todos
todoFactory.createMixedTodos(3, 2);     // 3 active, 2 completed
```

### **Environment Management**

Easily switch between environments:

```typescript
// In .env file
BASE_URL=https://todomvc.com/examples/typescript-react/
ENVIRONMENT=production

// Access in code
environmentManager.getBaseUrl();
environmentManager.getCurrentEnvironment();
```

## 📊 Reporting

The framework generates multiple report formats:

- **HTML Report**: Visual test results with screenshots and videos
- **JSON Report**: Machine-readable test results
- **JUnit XML**: CI/CD integration

View reports:
```bash
npm run test:report
```

## 🔧 Configuration

### **Playwright Configuration**

Customize in `playwright.config.ts`:
- Browser configurations
- Timeouts and retries
- Parallel execution
- Screenshots and videos
- Reporter settings

### **TypeScript Configuration**

Path aliases are configured for clean imports:
```typescript
import { TodoPageActions } from '@pages';
import { TodoDataFactory } from '@utils';
import { test, expect } from '@fixtures';
```

## 🎯 Best Practices Demonstrated

1. **Separation of Concerns**: Locators, actions, and tests are cleanly separated
2. **Type Safety**: Full TypeScript coverage with proper types
3. **Reusability**: Fixtures and factories maximize code reuse
4. **Maintainability**: Easy to update and extend
5. **Readability**: Tests are self-documenting
6. **Scalability**: Architecture supports growth
7. **Professional Standards**: Production-ready code quality

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [TodoMVC Project](https://todomvc.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Page Object Model Guide](./pages/README.md)

