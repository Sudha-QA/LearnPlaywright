/*
Validate error message in the login page
To record and generate code:
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/

To playback the recording:
px playwright test 03_Playwright_Codegen/05_TTA_Cart_Trial_2_validateErrMsg.spec.ts --headed
*/

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('sudha');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('sudha');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
});
