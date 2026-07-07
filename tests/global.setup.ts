import { test as setup } from '@playwright/test';
import { environmentManager } from '../utils/config/environment-manager';

/**
 * Global setup for TodoMVC tests
 * Runs once before all tests
 */
setup('global setup', async ({}) => {
  console.log('🚀 Starting TodoMVC Test Suite');
  console.log(`📍 Environment: ${environmentManager.getCurrentEnvironment()}`);
  console.log(`🌐 Base URL: ${environmentManager.getBaseUrl()}`);
  console.log('✅ Global setup complete');
});
