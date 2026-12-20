import { test, expect } from '@playwright/test';

test('successful log in', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');

    await page.getByPlaceholder('username').fill('standard_user');

    await page.getByPlaceholder('password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click({
        timeout: 5000
    });

    await expect(page).toHaveTitle('Swag Labs');
});

test('wrong password', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');

    await page.getByPlaceholder('username').fill('standard_user');

    await page.getByPlaceholder('password').fill('secret_sauce ');
        await page.getByRole('button', { name: 'Login' }).click({
        timeout: 1000
    });

    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
});