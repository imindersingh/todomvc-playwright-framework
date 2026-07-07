import { Locator, Page } from "@playwright/test";

/**
 * TodoMVC Page Locators
 * Pure selectors for TodoMVC application elements
 *
 * This class follows the Locator Layer pattern - only element references, no actions
 */
export class TodoPageLocators {
  readonly page: Page;

  // Main container
  readonly todoAppContainer: Locator;

  // Header section
  readonly headerSection: Locator;
  readonly newTodoInput: Locator;

  // Main section
  readonly mainSection: Locator;
  readonly toggleAllCheckbox: Locator;
  readonly toggleAllLabel: Locator;
  readonly todoList: Locator;

  // Todo item selectors
  readonly todoItems: Locator;
  readonly activeTodoItems: Locator;
  readonly completedTodoItems: Locator;

  // Footer section
  readonly footerSection: Locator;
  readonly todoCount: Locator;
  readonly todoCountNumber: Locator;
  readonly todoCountText: Locator;
  readonly clearCompletedButton: Locator;

  // Filter links
  readonly filterLinks: Locator;
  readonly filterAll: Locator;
  readonly filterActive: Locator;
  readonly filterCompleted: Locator;

  constructor(page: Page) {
    this.page = page;

    // Main container - use multiple possible selectors for resilience
    this.todoAppContainer = page
      .locator('section.todoapp, .todoapp, [data-testid="todo-app"]')
      .first();

    // Header section
    this.headerSection = page.locator("header.header, .header").first();
    this.newTodoInput = page
      .locator('input.new-todo, .new-todo, input[placeholder*="todo" i]')
      .first();

    // Main section
    this.mainSection = page.locator(".main");
    this.toggleAllCheckbox = page.locator(".toggle-all");
    this.toggleAllLabel = page.locator('label[for="toggle-all"]');
    this.todoList = page.locator(".todo-list");

    // Todo items
    this.todoItems = page.locator(".todo-list li");
    this.activeTodoItems = page.locator(".todo-list li:not(.completed)");
    this.completedTodoItems = page.locator(".todo-list li.completed");

    // Footer section
    this.footerSection = page.locator(".footer");
    this.todoCount = page.locator(".todo-count");
    this.todoCountNumber = page.locator(".todo-count strong");
    this.todoCountText = page.locator(".todo-count");
    this.clearCompletedButton = page.locator(".clear-completed");

    // Filters
    this.filterLinks = page.locator(".filters a");
    this.filterAll = page.locator('.filters a[href="#/"]');
    this.filterActive = page.locator('.filters a[href="#/active"]');
    this.filterCompleted = page.locator('.filters a[href="#/completed"]');
  }

  /**
   * Get a specific todo item by index (0-based)
   */
  getTodoItemByIndex(index: number): Locator {
    return this.todoItems.nth(index);
  }

  /**
   * Get a todo item by its text content
   */
  getTodoItemByText(text: string): Locator {
    return this.page.locator(".todo-list li", { hasText: text });
  }

  /**
   * Get the edit input for a specific todo item
   */
  getTodoEditInput(index: number): Locator {
    return this.getTodoItemByIndex(index).locator(".edit");
  }

  /**
   * Get the label (text) of a specific todo item
   */
  getTodoLabel(index: number): Locator {
    return this.getTodoItemByIndex(index).locator("label");
  }

  /**
   * Get the checkbox of a specific todo item
   */
  getTodoCheckbox(index: number): Locator {
    return this.getTodoItemByIndex(index).locator(".toggle");
  }

  /**
   * Get the delete button of a specific todo item
   */
  getTodoDeleteButton(index: number): Locator {
    return this.getTodoItemByIndex(index).locator(".destroy");
  }

  /**
   * Get the checkbox for a specific todo by text
   */
  getTodoCheckboxByText(text: string): Locator {
    return this.getTodoItemByText(text).locator(".toggle");
  }

  /**
   * Get the delete button for a specific todo by text
   */
  getTodoDeleteButtonByText(text: string): Locator {
    return this.getTodoItemByText(text).locator(".destroy");
  }
}
