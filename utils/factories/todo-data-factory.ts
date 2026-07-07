import { Todo } from '../types/todo';

/**
 * Todo Data Factory
 * Creates test data for TodoMVC application
 */
export class TodoDataFactory {
  private static todoCounter = 0;

  /**
   * Create a single todo with default or custom text
   */
  static createTodo(text?: string, completed: boolean = false): Todo {
    this.todoCounter++;
    return {
      text: text || `Test Todo ${this.todoCounter}`,
      completed,
    };
  }

  /**
   * Create multiple todos with sequential numbering
   */
  static createTodos(count: number, completed: boolean = false): Todo[] {
    return Array.from({ length: count }, (_, i) => 
      this.createTodo(`Test Todo ${this.todoCounter + i + 1}`, completed)
    );
  }

  /**
   * Create a mix of active and completed todos
   */
  static createMixedTodos(activeCount: number, completedCount: number): Todo[] {
    return [
      ...this.createTodos(activeCount, false),
      ...this.createTodos(completedCount, true),
    ];
  }

  /**
   * Create todos with specific texts
   */
  static createTodosWithTexts(texts: string[], completed: boolean = false): Todo[] {
    return texts.map(text => this.createTodo(text, completed));
  }

  /**
   * Reset the counter (useful for test isolation)
   */
  static resetCounter(): void {
    this.todoCounter = 0;
  }

  /**
   * Common test todo sets
   */
  static presets = {
    simple: (): Todo[] => this.createTodosWithTexts(['Buy milk', 'Walk the dog', 'Read a book']),
    
    shopping: (): Todo[] => this.createTodosWithTexts([
      'Buy groceries',
      'Get coffee beans',
      'Purchase cleaning supplies',
    ]),
    
    work: (): Todo[] => this.createTodosWithTexts([
      'Review pull requests',
      'Update documentation',
      'Attend team meeting',
      'Write unit tests',
    ]),
    
    longText: (): Todo => this.createTodo(
      'This is a very long todo item text to test how the application handles lengthy content and whether it displays properly without breaking the layout or causing any UI issues'
    ),
    
    specialCharacters: (): Todo[] => this.createTodosWithTexts([
      'Test with "quotes"',
      "Test with 'single quotes'",
      'Test with <html> tags',
      'Test with emoji 🎉 ✨ 🚀',
      'Test with symbols !@#$%^&*()',
    ]),
  };
}
