/**
 * Todo data types for TodoMVC application
 */

export interface Todo {
  id?: string;
  text: string;
  completed: boolean;
}

export interface TodoFilter {
  type: 'all' | 'active' | 'completed';
}

export interface TodoStats {
  total: number;
  active: number;
  completed: number;
}
