import { Page, expect } from "@playwright/test";
import { Todo, TodoStats } from "../../utils/types/todo";
import { TodoPageLocators } from "./todo-page-locators";

/**
 * TodoMVC Page Actions
 * Business workflows and actions for TodoMVC application
 *
 * This class follows the Action Layer pattern - implements high-level user workflows
 */
export class TodoPageActions {
  private locators: TodoPageLocators;

  constructor(private page: Page) {
    this.locators = new TodoPageLocators(page);
  }

  /**
   * Navigate to TodoMVC application
   */
  async goto(): Promise<void> {
    // Use a relative path so Playwright keeps any baseURL subpath (e.g. /examples/typescript-react/).
    await this.page.goto("");
    // Wait for the React app to fully render
    await this.page.waitForLoadState("domcontentloaded");
    // Wait for the new-todo input to be attached to the DOM and visible
    await this.locators.newTodoInput.waitFor({ state: "visible", timeout: 15000 });
  }

  /**
   * Add a new todo item
   */
  async addTodo(text: string): Promise<void> {
    await this.locators.newTodoInput.fill(text);
    await this.locators.newTodoInput.press("Enter");
    await expect(this.locators.getTodoItemByText(text)).toBeVisible();
  }

  /**
   * Add multiple todo items
   */
  async addTodos(todos: string[] | Todo[]): Promise<void> {
    for (const todo of todos) {
      const text = typeof todo === "string" ? todo : todo.text;
      await this.addTodo(text);
    }
  }

  /**
   * Toggle a todo item by index
   */
  async toggleTodoByIndex(index: number): Promise<void> {
    await this.locators.getTodoCheckbox(index).check();
  }

  /**
   * Toggle a todo item by text
   */
  async toggleTodoByText(text: string): Promise<void> {
    await this.locators.getTodoCheckboxByText(text).check();
  }

  /**
   * Untoggle (mark as active) a todo item by text
   */
  async untoggleTodoByText(text: string): Promise<void> {
    await this.locators.getTodoCheckboxByText(text).uncheck();
  }

  /**
   * Delete a todo item by index
   */
  async deleteTodoByIndex(index: number): Promise<void> {
    const todoItem = this.locators.getTodoItemByIndex(index);
    await todoItem.hover();
    await this.locators.getTodoDeleteButton(index).click();
    await expect(todoItem).not.toBeVisible();
  }

  /**
   * Delete a todo item by text
   */
  async deleteTodoByText(text: string): Promise<void> {
    const todoItem = this.locators.getTodoItemByText(text);
    await todoItem.hover();
    await this.locators.getTodoDeleteButtonByText(text).click();
    await expect(todoItem).not.toBeVisible();
  }

  /**
   * Edit a todo item by double-clicking and entering new text
   */
  async editTodoByIndex(index: number, newText: string): Promise<void> {
    await this.locators.getTodoLabel(index).dblclick();
    const editInput = this.locators.getTodoEditInput(index);
    await editInput.fill(newText);
    await editInput.press("Enter");
    await expect(this.locators.getTodoItemByText(newText)).toBeVisible();
  }

  /**
   * Edit a todo item by text
   */
  async editTodoByText(oldText: string, newText: string): Promise<void> {
    const todoItem = this.locators.getTodoItemByText(oldText);
    await todoItem.locator("label").dblclick();
    const editInput = todoItem.locator(".edit");
    await editInput.fill(newText);
    await editInput.press("Enter");
    await expect(this.locators.getTodoItemByText(newText)).toBeVisible();
  }

  /**
   * Toggle all todos (complete/uncomplete all)
   */
  async toggleAll(): Promise<void> {
    await this.locators.toggleAllCheckbox.click();
  }

  /**
   * Clear all completed todos
   */
  async clearCompleted(): Promise<void> {
    await this.locators.clearCompletedButton.click();
  }

  /**
   * Filter todos by status
   */
  async filterBy(filter: "all" | "active" | "completed"): Promise<void> {
    switch (filter) {
      case "all":
        await this.locators.filterAll.click();
        break;
      case "active":
        await this.locators.filterActive.click();
        break;
      case "completed":
        await this.locators.filterCompleted.click();
        break;
    }
  }

  /**
   * Get the count of active todos
   */
  async getActiveTodoCount(): Promise<number> {
    const text = await this.locators.todoCountNumber.textContent();
    return parseInt(text || "0");
  }

  /**
   * Get statistics about todos
   */
  async getTodoStats(): Promise<TodoStats> {
    const total = await this.locators.todoItems.count();
    const completed = await this.locators.completedTodoItems.count();
    const active = total - completed;

    return { total, active, completed };
  }

  /**
   * Verify a todo exists with specific text
   */
  async verifyTodoExists(text: string): Promise<void> {
    await expect(this.locators.getTodoItemByText(text)).toBeVisible();
  }

  /**
   * Verify a todo is completed
   */
  async verifyTodoCompleted(text: string): Promise<void> {
    const todoItem = this.locators.getTodoItemByText(text);
    await expect(todoItem).toHaveClass(/completed/);
  }

  /**
   * Verify a todo is active (not completed)
   */
  async verifyTodoActive(text: string): Promise<void> {
    const todoItem = this.locators.getTodoItemByText(text);
    await expect(todoItem).not.toHaveClass(/completed/);
  }

  /**
   * Verify the number of visible todos
   */
  async verifyTodoCount(count: number): Promise<void> {
    await expect(this.locators.todoItems).toHaveCount(count);
  }

  /**
   * Verify the active todo count in the footer
   */
  async verifyActiveTodoCountText(count: number): Promise<void> {
    const expectedText = count === 1 ? "item left" : "items left";
    await expect(this.locators.todoCount).toContainText(
      `${count} ${expectedText}`
    );
  }

  /**
   * Verify the clear completed button visibility
   */
  async verifyClearCompletedVisible(visible: boolean = true): Promise<void> {
    if (visible) {
      await expect(this.locators.clearCompletedButton).toBeVisible();
    } else {
      await expect(this.locators.clearCompletedButton).not.toBeVisible();
    }
  }

  /**
   * Verify the main section is visible or hidden
   */
  async verifyMainSectionVisible(visible: boolean = true): Promise<void> {
    if (visible) {
      await expect(this.locators.mainSection).toBeVisible();
    } else {
      await expect(this.locators.mainSection).not.toBeVisible();
    }
  }

  /**
   * Get the locators for direct access if needed
   */
  getLocators(): TodoPageLocators {
    return this.locators;
  }
}
