/**
 * Environment configuration types for TodoMVC testing framework
 */

export interface EnvironmentConfig {
  baseUrl: string;
  timeout: {
    default: number;
    navigation: number;
  };
  browser: {
    headless: boolean;
  };
  ci: boolean;
  workers: number;
  retries: number;
}

export type EnvironmentName = 'production' | 'local';
