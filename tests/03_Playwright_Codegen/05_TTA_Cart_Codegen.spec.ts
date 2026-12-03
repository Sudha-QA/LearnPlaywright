/*
Command to generate code:
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/

use record in the script window and also in the main web page.
Once recorded, use the code to create the scenario.

To run the generated code, use the below command:
npx playwright test 03_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts --headed
To view the report:
npx playwright show-report
*/

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('tta_secret');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="primary-header"]').getByText('TTACart').click();
});