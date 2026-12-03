import { test, expect} from '@playwright/test'

test('Verify the TheTestingAcademy works',async ({ page }) => {
      await page.goto("https://sdet.live");
});


/*

headless method: npx playwright test 04_tta-verify.spec.ts
headed command: npx playwright test 04_tta-verify.spec.ts --headed

*/