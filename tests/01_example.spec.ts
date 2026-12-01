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


*/