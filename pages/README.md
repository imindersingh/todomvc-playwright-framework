# Page Object Model (POM) Architecture Guide

## 🎯 **Modern POM Philosophy**

This framework implements a **flexible, maintainable Page Object Model** that balances simplicity with enterprise needs. Our approach focuses on:

- ✅ **Separation of Concerns**: Locators and Actions are separate
- ✅ **Flexibility**: Use high-level actions OR direct locators as needed  
- ✅ **Maintainability**: Easy to update and extend
- ✅ **Team Collaboration**: Clear patterns for consistent development

## 🏗️ **Architecture**

### **Two-Layer Approach**

```
┌─────────────────┐    ┌─────────────────┐    ┌──────────────────┐
│   Test Layer    │    │   Action Layer  │    │  Locator Layer   │
│                 │    │                 │    │                  │
│ • Test logic    │───▶│ • Business      │───▶│ • Pure selectors │
│ • Assertions    │    │   workflows     │    │ • Element refs   │
│ • Fixtures      │    │ • Validations   │    │ • Dynamic finders│
└─────────────────┘    └─────────────────┘    └──────────────────┘
```

## 📁 **File Structure**

```
pages/
├── todo/
│   ├── todo-page-actions.ts        # Business workflows
│   └── todo-page-locators.ts       # Element selectors
├── index.ts                         # Central exports
└── README.md                        # This guide
```

## 🔍 **Layer Details**

### **1. Locator Classes** (Pure Selectors)

**Purpose**: Define element selectors only - no actions or business logic

```typescript
// Example: todo-page-locators.ts
export class TodoPageLocators {
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;

  constructor(private page: Page) {
    this.newTodoInput = page.locator('.new-todo');
    this.todoItems = page.locator('.todo-list li');
  }

  // Dynamic locator for parameterized selectors
  getTodoItemByText(text: string): Locator {
    return this.page.locator('.todo-list li', { hasText: text });
  }
}
```

### **2. Action Classes** (Business Workflows)

**Purpose**: Implement business logic and user workflows

```typescript
// Example: todo-page-actions.ts
export class TodoPageActions {
  private locators: TodoPageLocators;

  constructor(private page: Page) {
    this.locators = new TodoPageLocators(page);
  }

  async addTodo(text: string): Promise<void> {
    await this.locators.newTodoInput.fill(text);
    await this.locators.newTodoInput.press('Enter');
    
    // Include validation
    await expect(this.locators.getTodoItemByText(text)).toBeVisible();
  }

  async deleteTodoByText(text: string): Promise<void> {
    const todoItem = this.locators.getTodoItemByText(text);
    await todoItem.hover();
    await this.locators.getTodoDeleteButtonByText(text).click();
    await expect(todoItem).not.toBeVisible();
  }
}
```

## 🎯 **Usage Patterns**

### **Pattern 1: High-Level Actions** (Recommended)

Use action classes for business workflows:

```typescript
import { TodoPageActions } from '@pages';

test('should add todo', async ({ page }) => {
  const todoPage = new TodoPageActions(page);
  await todoPage.goto();
  await todoPage.addTodo('Buy milk');
  await todoPage.verifyTodoExists('Buy milk');
});
```

### **Pattern 2: Direct Locator Access** (For custom interactions)

Access locators directly when you need custom logic:

```typescript
import { TodoPageActions } from '@pages';

test('should verify todo styling', async ({ page }) => {
  const todoPage = new TodoPageActions(page);
  const locators = todoPage.getLocators();
  
  await expect(locators.todoItems.first()).toHaveCSS('color', 'rgb(0, 0, 0)');
});
```

### **Pattern 3: Mixed Approach** (Maximum flexibility)

Combine both approaches as needed:

```typescript
test('should add and verify todo with custom check', async ({ page }) => {
  const todoPage = new TodoPageActions(page);
  const locators = todoPage.getLocators();
  
  // Use high-level action
  await todoPage.addTodo('Test todo');
  
  // Use direct locator for custom interaction
  await expect(locators.getTodoItemByText('Test todo')).toHaveClass(/active/);
});
```

## ✅ **Benefits of This Approach**

1. **Maintainability**: When selectors change, update only locator files
2. **Reusability**: Actions can be used across multiple tests
3. **Readability**: Tests read like business requirements
4. **Flexibility**: Choose the right level of abstraction for each test
5. **Team Collaboration**: Clear patterns for all team members

## 📝 **Best Practices**

1. **Locator Classes Should**:
   - Only contain element selectors
   - Use meaningful property names
   - Include dynamic selectors for parameterized elements
   - Be readonly where possible

2. **Action Classes Should**:
   - Implement business workflows
   - Include built-in validations
   - Use descriptive method names
   - Return promises for async operations

3. **Tests Should**:
   - Use action classes for common workflows
   - Access locators directly only when needed
   - Keep test logic simple and readable
   - Focus on business scenarios, not implementation details

## 🚀 **Getting Started**

To add a new page object:

1. Create a locator class with element selectors
2. Create an action class with business workflows
3. Export both from `pages/index.ts`
4. Use in your tests with clear, descriptive method calls

## 💡 **Examples**

See the `tests/todos/` directory for real-world examples of this pattern in action.
