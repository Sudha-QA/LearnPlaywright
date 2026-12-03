import {test, expect} from '@playwright/test';

test('has title', async({page})=>{
    //Browser, Context -> has been set and Page is given
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
});


/*
From terminal - To run the program follow below steps:
cd 'C:\Sudha Work Space\Automation class\LearnPlaywright\tests'
clear -> to clear the terminal
npx playwright test --headed
npx playwright test tests 01_example.spec.ts // This runs all the program in the tests
npx playwright test 01_example.spec.ts --headed  // This runs exact file that is mentioned.
npx playwright show-report // Shows the report

*/