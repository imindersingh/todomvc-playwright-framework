# 🎓 Onboarding Guide for TodoMVC Playwright Framework

Welcome to the TodoMVC Playwright TypeScript Testing Framework! This guide will help you understand the framework and get productive quickly.

## 📋 Table of Contents

1. [Framework Overview](#framework-overview)
2. [Key Concepts](#key-concepts)
3. [Project Structure](#project-structure)
4. [Writing Your First Test](#writing-your-first-test)
5. [Working with Page Objects](#working-with-page-objects)
6. [Using Fixtures](#using-fixtures)
7. [Test Data Management](#test-data-management)
8. [Best Practices](#best-practices)
9. [Common Patterns](#common-patterns)
10. [Troubleshooting](#troubleshooting)

## 🎯 Framework Overview

### What is This Framework?

This is an **enterprise-grade testing framework** built with:
- **Playwright**: Modern browser automation
- **TypeScript**: Type-safe testing with IntelliSense
- **Page Object Model**: Maintainable test architecture
- **Custom Fixtures**: Reusable test components

### Why This Architecture?

**Traditional Approach:**
```typescript
// ❌ Hard to maintain
test('add todo', async ({ page }) => {
  await page.goto('https://todomvc.com/...');
  await page.locator('.new-todo').fill('Buy milk');
  await page.locator('.new-todo').press('Enter');
  await expect(page.locator('.todo-list li').first()).toContainText('Buy milk');
});
```

**Our Approach:**
```typescript
// ✅ Clean, maintainable, reusable
test('add todo', async ({ todoPage }) => {
  await todoPage.addTodo('Buy milk');
  await todoPage.verifyTodoExists('Buy milk');
});
```

## 🔑 Key Concepts

### 1. Two-Layer Page Object Model

**Layer 1: Locators** (Where elements are)
```typescript
// todo-page-locators.ts
export class TodoPageLocators {
  readonly newTodoInput: Locator;
  
  constructor(private page: Page) {
    this.newTodoInput = page.locator('.new-todo');
  }
}
```

**Layer 2: Actions** (What users do)
```typescript
// todo-page-actions.ts
export class TodoPageActions {
  private locators: TodoPageLocators;
  
  async addTodo(text: string): Promise<void> {
    await this.locators.newTodoInput.fill(text);
    await this.locators.newTodoInput.press('Enter');
  }
}
```

### 2. Custom Fixtures

Fixtures provide pre-configured dependencies to tests:

```typescript
test('my test', async ({ todoPage, todoFactory }) => {
  // todoPage is ready to use
  // todoFactory is ready to create test data
});
```

### 3. Test Data Factories

Generate consistent test data:

```typescript
// Simple todos
const todos = todoFactory.createTodos(3);

// Predefined sets
const shoppingList = todoFactory.presets.shopping();
```

## 📁 Project Structure

```
todomvc-playwright-framework/
├── tests/                    # Your test files go here
│   └── todos/
│       └── todos.spec.ts     # Example test suite
├── pages/                    # Page objects
│   └── todo/
│       ├── todo-page-locators.ts   # Element selectors
│       └── todo-page-actions.ts     # User actions
├── fixtures/                 # Custom fixtures
│   └── todo-fixtures.ts      # TodoMVC fixtures
├── utils/                    # Helpers and utilities
│   ├── factories/            # Test data factories
│   ├── config/               # Environment config
│   └── types/                # TypeScript types
└── playwright.config.ts      # Framework configuration
```

## 🚀 Writing Your First Test

### Step 1: Create a Test File

Create `tests/my-tests/my-first-test.spec.ts`:

```typescript
import { test, expect } from '../../fixtures';

test.describe('My First Tests', () => {
  test('should add a todo', async ({ todoPage }) => {
    // Test code goes here
  });
});
```

### Step 2: Use the todoPage Fixture

The `todoPage` fixture is pre-configured and ready:

```typescript
test('should add a todo', async ({ todoPage }) => {
  // Already on the TodoMVC page!
  await todoPage.addTodo('Learn Playwright');
  await todoPage.verifyTodoExists('Learn Playwright');
});
```

### Step 3: Run Your Test

```bash
npm test -- tests/my-tests/my-first-test.spec.ts
```

## 📄 Working with Page Objects

### When to Use Actions

Use high-level actions for business workflows:

```typescript
test('complete workflow', async ({ todoPage }) => {
  await todoPage.addTodo('Task 1');
  await todoPage.toggleTodoByText('Task 1');
  await todoPage.verifyTodoCompleted('Task 1');
});
```

### When to Use Locators Directly

Access locators for custom interactions:

```typescript
test('custom styling check', async ({ todoPage }) => {
  await todoPage.addTodo('Styled task');
  
  const locators = todoPage.getLocators();
  const todo = locators.getTodoItemByText('Styled task');
  
  await expect(todo).toHaveCSS('color', 'rgb(77, 77, 77)');
});
```

### Available Actions

```typescript
// Navigation
await todoPage.goto();

// CRUD Operations
await todoPage.addTodo('text');
await todoPage.addTodos(['todo1', 'todo2']);
await todoPage.editTodoByText('old', 'new');
await todoPage.deleteTodoByText('text');

// Status Management
await todoPage.toggleTodoByText('text');
await todoPage.untoggleTodoByText('text');
await todoPage.toggleAll();

// Filtering
await todoPage.filterBy('all');
await todoPage.filterBy('active');
await todoPage.filterBy('completed');

// Bulk Actions
await todoPage.clearCompleted();

// Verification
await todoPage.verifyTodoExists('text');
await todoPage.verifyTodoCompleted('text');
await todoPage.verifyTodoActive('text');
await todoPage.verifyTodoCount(5);
```

## 🎭 Using Fixtures

### Available Fixtures

1. **todoPage**: Pre-configured TodoPageActions instance
2. **todoFactory**: Test data factory

### Basic Usage

```typescript
test('use both fixtures', async ({ todoPage, todoFactory }) => {
  const todos = todoFactory.createTodos(3);
  await todoPage.addTodos(todos);
});
```

### Automatic Setup

Fixtures handle setup automatically:
- `todoPage`: Navigates to TodoMVC before each test
- `todoFactory`: Resets counter before each test

## 🏭 Test Data Management

### Factory Presets

```typescript
// Simple todos
todoFactory.presets.simple();
// Returns: ['Buy milk', 'Walk the dog', 'Read a book']

// Shopping list
todoFactory.presets.shopping();
// Returns: ['Buy groceries', 'Get coffee beans', 'Purchase cleaning supplies']

// Work tasks
todoFactory.presets.work();
// Returns: ['Review pull requests', 'Update documentation', ...]

// Edge cases
todoFactory.presets.longText();
todoFactory.presets.specialCharacters();
```

### Custom Data

```typescript
// Create N todos
const todos = todoFactory.createTodos(5);

// Create with specific texts
const customTodos = todoFactory.createTodosWithTexts([
  'Task 1',
  'Task 2',
  'Task 3'
]);

// Create mixed (active + completed)
const mixed = todoFactory.createMixedTodos(3, 2); // 3 active, 2 completed
```

## ✅ Best Practices

### 1. Use Descriptive Test Names

```typescript
// ❌ Bad
test('test 1', async ({ todoPage }) => { ... });

// ✅ Good
test('should add todo and verify it appears in the list', async ({ todoPage }) => { ... });
```

### 2. One Assertion Per Test (Generally)

```typescript
// ✅ Good - focused test
test('should add todo', async ({ todoPage }) => {
  await todoPage.addTodo('Task');
  await todoPage.verifyTodoExists('Task');
});

test('should mark todo as completed', async ({ todoPage }) => {
  await todoPage.addTodo('Task');
  await todoPage.toggleTodoByText('Task');
  await todoPage.verifyTodoCompleted('Task');
});
```

### 3. Use beforeEach for Common Setup

```typescript
test.describe('Todo Operations', () => {
  test.beforeEach(async ({ todoPage, todoFactory }) => {
    const todos = todoFactory.createTodos(3);
    await todoPage.addTodos(todos);
  });

  test('should filter active todos', async ({ todoPage }) => {
    await todoPage.filterBy('active');
    await todoPage.verifyTodoCount(3);
  });
});
```

### 4. Keep Tests Independent

```typescript
// ❌ Bad - tests depend on each other
test('add todo', async ({ todoPage }) => {
  await todoPage.addTodo('Task');
});

test('complete todo', async ({ todoPage }) => {
  // Assumes previous test ran!
  await todoPage.toggleTodoByText('Task');
});

// ✅ Good - each test is independent
test('should complete todo', async ({ todoPage }) => {
  await todoPage.addTodo('Task');
  await todoPage.toggleTodoByText('Task');
  await todoPage.verifyTodoCompleted('Task');
});
```

## 🔄 Common Patterns

### Pattern: Test a Complete Workflow

```typescript
test('should complete full todo lifecycle', async ({ todoPage }) => {
  // Add
  await todoPage.addTodo('New task');
  await todoPage.verifyTodoExists('New task');
  
  // Edit
  await todoPage.editTodoByText('New task', 'Updated task');
  await todoPage.verifyTodoExists('Updated task');
  
  // Complete
  await todoPage.toggleTodoByText('Updated task');
  await todoPage.verifyTodoCompleted('Updated task');
  
  // Delete
  await todoPage.deleteTodoByText('Updated task');
  await todoPage.verifyTodoCount(0);
});
```

### Pattern: Test Filtering

```typescript
test('should show only active todos', async ({ todoPage, todoFactory }) => {
  const todos = todoFactory.createTodos(3);
  await todoPage.addTodos(todos);
  
  await todoPage.toggleTodoByText(todos[0].text);
  
  await todoPage.filterBy('active');
  await todoPage.verifyTodoCount(2);
});
```

### Pattern: Test Edge Cases

```typescript
test('should handle special characters', async ({ todoPage }) => {
  await todoPage.addTodo('Task with "quotes"');
  await todoPage.verifyTodoExists('Task with "quotes"');
  
  await todoPage.addTodo('Task with emoji 🎉');
  await todoPage.verifyTodoExists('Task with emoji 🎉');
});
```

## 🐛 Troubleshooting

### Issue: Test Times Out

**Cause**: Element not found or page not loaded

**Solution**:
```typescript
// Add explicit waits
const locators = todoPage.getLocators();
await expect(locators.todoAppContainer).toBeVisible();
```

### Issue: Flaky Tests

**Cause**: Race conditions or timing issues

**Solution**: Use Playwright's built-in waiting:
```typescript
// ✅ Good - waits automatically
await todoPage.verifyTodoExists('Task');

// ❌ Avoid - can be flaky
const count = await locators.todoItems.count();
expect(count).toBe(1);
```

### Issue: TypeScript Errors

**Cause**: Missing types or incorrect imports

**Solution**: Check imports and run TypeScript check:
```bash
npx tsc --noEmit
```

## 🎓 Next Steps

1. **Read the Examples**: Check `tests/todos/todos.spec.ts` for comprehensive examples
2. **Explore Page Objects**: Review `pages/todo/` to understand the implementation
3. **Try the Patterns**: Write tests using different patterns
4. **Extend the Framework**: Add your own page objects and utilities

## 📚 Additional Resources

- [Main README](../README.md) - Framework overview
- [Page Object Guide](../pages/README.md) - Detailed POM architecture
- [Playwright Docs](https://playwright.dev/) - Official documentation

## 💡 Tips for Success

1. **Start Simple**: Begin with basic tests, then add complexity
2. **Use IntelliSense**: Let your IDE guide you with auto-completion
3. **Read Existing Tests**: Learn from the example test suite
4. **Ask Questions**: Review the documentation when stuck
5. **Run Tests Often**: Verify your changes frequently

---

**Ready to start testing? Run your first test suite:**

```bash
npm test
```
