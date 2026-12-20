import { test, Page, expect } from '@playwright/test';

export async function successfulLogin(
    page: Page,
    username: string,
    password: string
) {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');

    await page.getByPlaceholder('username').fill(username);

    await page.getByPlaceholder('password').fill(password);

    await page.getByRole('button', { name: 'Login' }).click({
        timeout: 5000
    });

    await expect(page).toHaveTitle('Swag Labs');
};