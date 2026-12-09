const {test, expect} = require('@playwright/test');

test('Open DemoWebsite', async({page}) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle(/Swag Labs/);
    console.log('Website opened successfully');
}

);