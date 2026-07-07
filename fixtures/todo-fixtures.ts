import { test as base } from '@playwright/test';
import { TodoPageActions } from '../pages/todo/todo-page-actions';
import { TodoDataFactory } from '../utils/factories/todo-data-factory';

/**
 * Custom fixtures for TodoMVC testing
 * Extends Playwright's base test with domain-specific fixtures
 */
type TodoFixtures = {
  todoPage: TodoPageActions;
  todoFactory: typeof TodoDataFactory;
};

/**
 * Extended test with TodoMVC fixtures
 * 
 * Usage in tests:
 * test('my test', async ({ todoPage, todoFactory }) => {
 *   await todoPage.goto();
 *   const todos = todoFactory.presets.simple();
 *   await todoPage.addTodos(todos);
 * });
 */
export const test = base.extend<TodoFixtures>({
  /**
   * Provides a TodoPageActions instance for each test
   * Automatically navigates to the TodoMVC page before each test
   */
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPageActions(page);
    await todoPage.goto();
    await use(todoPage);
  },

  /**
   * Provides the TodoDataFactory for creating test data
   * Resets the counter before each test for consistent data
   */
  todoFactory: async ({}, use) => {
    TodoDataFactory.resetCounter();
    await use(TodoDataFactory);
  },
});

export { expect } from '@playwright/test';
