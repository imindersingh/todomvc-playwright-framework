import { EnvironmentConfig, EnvironmentName } from "./types/environment";

/**
 * Environment Manager for TodoMVC Testing Framework
 * Manages configuration across different environments
 */
export class EnvironmentManager {
  private static instance: EnvironmentManager;
  private currentEnvironment: EnvironmentName;

  private environments: Record<EnvironmentName, EnvironmentConfig> = {
    production: {
      baseUrl: "https://todomvc.com/examples/typescript-react/",
      timeout: {
        default: 30000,
        navigation: 60000,
      },
      browser: {
        headless: true,
      },
      ci: false,
      workers: 4,
      retries: 2,
    },
    local: {
      baseUrl: "http://localhost:3000",
      timeout: {
        default: 30000,
        navigation: 60000,
      },
      browser: {
        headless: false,
      },
      ci: false,
      workers: 1,
      retries: 0,
    },
  };

  private constructor() {
    this.currentEnvironment =
      (process.env.ENVIRONMENT as EnvironmentName) || "production";
  }

  /**
   * Get the singleton instance of EnvironmentManager
   */
  public static getInstance(): EnvironmentManager {
    if (!EnvironmentManager.instance) {
      EnvironmentManager.instance = new EnvironmentManager();
    }
    return EnvironmentManager.instance;
  }

  /**
   * Get the current environment configuration
   */
  public getConfig(): EnvironmentConfig {
    return this.environments[this.currentEnvironment];
  }

  /**
   * Get the base URL for the current environment
   */
  public getBaseUrl(): string {
    return process.env.BASE_URL || this.getConfig().baseUrl;
  }

  /**
   * Get the current environment name
   */
  public getCurrentEnvironment(): EnvironmentName {
    return this.currentEnvironment;
  }

  /**
   * Set the current environment
   */
  public setEnvironment(environment: EnvironmentName): void {
    this.currentEnvironment = environment;
  }
}

// Export singleton instance
export const environmentManager = EnvironmentManager.getInstance();
