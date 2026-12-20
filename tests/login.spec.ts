import { test, expect } from '@playwright/test';

test('log in', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');

    await page.getByPlaceholder('username').fill('standard_user');

    await page.getByPlaceholder('password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click({
        timeout: 5000
    });

    await expect(page).toHaveTitle('Swag Labs');

});