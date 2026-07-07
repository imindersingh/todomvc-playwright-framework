import { expect, test } from "../../fixtures";

/**
 * TodoMVC Basic CRUD Operations Test Suite
 * Demonstrates core functionality of adding, editing, deleting todos
 */
test.describe("TodoMVC - Basic CRUD Operations", () => {
  test("should add a new todo item", async ({ todoPage }) => {
    await todoPage.addTodo("Buy groceries");
    await todoPage.verifyTodoExists("Buy groceries");
    await todoPage.verifyTodoCount(1);
  });

  test("should add multiple todo items", async ({ todoPage, todoFactory }) => {
    const todos = todoFactory.presets.simple();
    await todoPage.addTodos(todos);

    await todoPage.verifyTodoCount(3);
    for (const todo of todos) {
      await todoPage.verifyTodoExists(todo.text);
    }
  });

  test("should not add empty todo", async ({ todoPage }) => {
    const locators = todoPage.getLocators();
    await locators.newTodoInput.press("Enter");
    await todoPage.verifyTodoCount(0);
  });

  test("should edit an existing todo", async ({ todoPage }) => {
    await todoPage.addTodo("Original text");
    await todoPage.editTodoByText("Original text", "Updated text");

    await todoPage.verifyTodoExists("Updated text");
    await expect(
      todoPage.getLocators().getTodoItemByText("Original text")
    ).not.toBeVisible();
  });

  test("should delete a todo item", async ({ todoPage }) => {
    await todoPage.addTodo("Todo to delete");
    await todoPage.verifyTodoExists("Todo to delete");

    await todoPage.deleteTodoByText("Todo to delete");
    await todoPage.verifyTodoCount(0);
  });

  test("should delete a todo from multiple items", async ({
    todoPage,
    todoFactory,
  }) => {
    const todos = todoFactory.presets.simple();
    await todoPage.addTodos(todos);
    await todoPage.verifyTodoCount(3);

    await todoPage.deleteTodoByText(todos[1].text);
    await todoPage.verifyTodoCount(2);
    await todoPage.verifyTodoExists(todos[0].text);
    await todoPage.verifyTodoExists(todos[2].text);
  });
});

/**
 * TodoMVC Todo Status Test Suite
 * Tests for completing, uncompleting, and filtering todos
 */
test.describe("TodoMVC - Todo Status Management", () => {
  test("should mark todo as completed", async ({ todoPage }) => {
    await todoPage.addTodo("Complete this task");
    await todoPage.toggleTodoByText("Complete this task");

    await todoPage.verifyTodoCompleted("Complete this task");
    await todoPage.verifyActiveTodoCountText(0);
  });

  test(
    "should mark todo as active after being completed",
    { tag: "@iminder" },
    async ({ todoPage }) => {
      await todoPage.addTodo("Toggle test");
      await todoPage.toggleTodoByText("Toggle test");
      await todoPage.verifyTodoCompleted("Toggle test");

      await todoPage.untoggleTodoByText("Toggle test");
      await todoPage.verifyTodoActive("Toggle test");
      await todoPage.verifyActiveTodoCountText(1);
    }
  );

  test("should toggle all todos to completed", async ({
    todoPage,
    todoFactory,
  }) => {
    const todos = todoFactory.createTodos(3);
    await todoPage.addTodos(todos);

    await todoPage.toggleAll();

    for (const todo of todos) {
      await todoPage.verifyTodoCompleted(todo.text);
    }
    await todoPage.verifyActiveTodoCountText(0);
  });

  test("should toggle all todos back to active", async ({
    todoPage,
    todoFactory,
  }) => {
    const todos = todoFactory.createTodos(3);
    await todoPage.addTodos(todos);

    await todoPage.toggleAll(); // Mark all completed
    await todoPage.toggleAll(); // Mark all active

    for (const todo of todos) {
      await todoPage.verifyTodoActive(todo.text);
    }
    await todoPage.verifyActiveTodoCountText(3);
  });

  test("should show correct active count", async ({
    todoPage,
    todoFactory,
  }) => {
    const todos = todoFactory.createTodos(5);
    await todoPage.addTodos(todos);

    await todoPage.verifyActiveTodoCountText(5);

    await todoPage.toggleTodoByText(todos[0].text);
    await todoPage.verifyActiveTodoCountText(4);

    await todoPage.toggleTodoByText(todos[1].text);
    await todoPage.verifyActiveTodoCountText(3);
  });
});

/**
 * TodoMVC Filtering Test Suite
 * Tests for filtering todos by status (all, active, completed)
 */
test.describe("TodoMVC - Todo Filtering", () => {
  test.beforeEach(async ({ todoPage, todoFactory }) => {
    // Setup: Add mix of active and completed todos
    const todos = todoFactory.createTodos(3);
    await todoPage.addTodos(todos);
    await todoPage.toggleTodoByText(todos[0].text);
    await todoPage.toggleTodoByText(todos[1].text);
  });

  test("should show all todos by default", async ({ todoPage }) => {
    await todoPage.verifyTodoCount(3);
  });

  test("should filter active todos", async ({ todoPage, todoFactory }) => {
    await todoPage.filterBy("active");

    const locators = todoPage.getLocators();
    await expect(locators.activeTodoItems).toHaveCount(1);
  });

  test("should filter completed todos", async ({ todoPage }) => {
    await todoPage.filterBy("completed");

    const locators = todoPage.getLocators();
    await expect(locators.completedTodoItems).toHaveCount(2);
  });

  test("should switch between filters", async ({ todoPage }) => {
    await todoPage.filterBy("active");
    await todoPage.verifyTodoCount(1);

    await todoPage.filterBy("completed");
    await todoPage.verifyTodoCount(2);

    await todoPage.filterBy("all");
    await todoPage.verifyTodoCount(3);
  });
});

/**
 * TodoMVC Bulk Actions Test Suite
 * Tests for clearing completed todos
 */
test.describe("TodoMVC - Bulk Actions", () => {
  test("should clear completed todos", async ({ todoPage, todoFactory }) => {
    const todos = todoFactory.createTodos(4);
    await todoPage.addTodos(todos);

    await todoPage.toggleTodoByText(todos[0].text);
    await todoPage.toggleTodoByText(todos[1].text);

    await todoPage.clearCompleted();

    await todoPage.verifyTodoCount(2);
    await todoPage.verifyTodoExists(todos[2].text);
    await todoPage.verifyTodoExists(todos[3].text);
  });

  test("should hide clear completed button when no completed todos", async ({
    todoPage,
  }) => {
    await todoPage.addTodo("Active todo");
    await todoPage.verifyClearCompletedVisible(false);
  });

  test("should show clear completed button when todos are completed", async ({
    todoPage,
  }) => {
    await todoPage.addTodo("Todo to complete");
    await todoPage.toggleTodoByText("Todo to complete");
    await todoPage.verifyClearCompletedVisible(true);
  });
});

/**
 * TodoMVC Edge Cases Test Suite
 * Tests for special characters, long text, and boundary conditions
 */
test.describe("TodoMVC - Edge Cases", () => {
  test("should handle special characters in todo text", async ({
    todoPage,
    todoFactory,
  }) => {
    const specialTodos = todoFactory.presets.specialCharacters();

    for (const todo of specialTodos) {
      await todoPage.addTodo(todo.text);
      await todoPage.verifyTodoExists(todo.text);
    }
  });

  test("should handle very long todo text", async ({
    todoPage,
    todoFactory,
  }) => {
    const longTodo = todoFactory.presets.longText();
    await todoPage.addTodo(longTodo.text);
    await todoPage.verifyTodoExists(longTodo.text);
  });

  test("should trim whitespace from todo text", async ({ todoPage }) => {
    const locators = todoPage.getLocators();
    await locators.newTodoInput.fill("  Todo with spaces  ");
    await locators.newTodoInput.press("Enter");

    // TodoMVC should trim the whitespace
    const todoText = await locators.todoItems.first().textContent();
    expect(todoText?.trim()).toBe("Todo with spaces");
  });

  test("should handle rapid todo additions", async ({ todoPage }) => {
    const todos = ["First", "Second", "Third", "Fourth", "Fifth"];

    for (const todo of todos) {
      await todoPage.addTodo(todo);
    }

    await todoPage.verifyTodoCount(5);
  });
});

/**
 * TodoMVC UI State Test Suite
 * Tests for proper UI state management
 */
test.describe("TodoMVC - UI State", () => {
  test("should hide main section when no todos", async ({ todoPage }) => {
    await todoPage.verifyMainSectionVisible(false);
  });

  test("should show main section when todos exist", async ({ todoPage }) => {
    await todoPage.addTodo("First todo");
    await todoPage.verifyMainSectionVisible(true);
  });

  test("should hide footer when no todos", async ({ page, todoPage }) => {
    const locators = todoPage.getLocators();
    await expect(locators.footerSection).not.toBeVisible();
  });

  test("should show footer when todos exist", async ({ todoPage }) => {
    await todoPage.addTodo("First todo");
    const locators = todoPage.getLocators();
    await expect(locators.footerSection).toBeVisible();
  });

  test("should persist todos after page reload", async ({ page, todoPage }) => {
    await todoPage.addTodo("Persistent todo");
    await todoPage.verifyTodoExists("Persistent todo");

    await page.reload();

    await todoPage.verifyTodoExists("Persistent todo");
    await todoPage.verifyTodoCount(1);
  });
});
