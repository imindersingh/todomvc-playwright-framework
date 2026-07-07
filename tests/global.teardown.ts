import { test as teardown } from '@playwright/test';

/**
 * Global teardown for TodoMVC tests
 * Runs once after all tests
 */
teardown('global teardown', async ({}) => {
  console.log('🏁 TodoMVC Test Suite Complete');
  console.log('✅ Global teardown complete');
});
