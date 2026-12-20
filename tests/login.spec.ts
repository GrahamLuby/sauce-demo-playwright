import { test, expect } from '@playwright/test';
import { successfulLogin } from './common-utils';

test('successful log in', async ({ page }) => {
    await successfulLogin(page);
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