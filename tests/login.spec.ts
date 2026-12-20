import { test, expect } from '@playwright/test';
import { login } from './common-utils';
import { users } from '../test-data/users.ts';

test('successful log in - standard user', async ({ page }) => {
    await login(
        page,
        users.standardUser.username,
        users.standardUser.password
    );
    await expect(page.getByText('Products')).toBeVisible();
});

test('wrong username', async ({ page }) => {
    await login(
        page,
        users.wrongUsername.username,
        users.wrongUsername.password
    )
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
});

test('wrong password', async ({ page }) => {
    await login(
        page,
        users.wrongPassword.username,
        users.wrongPassword.password
    )
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
});

test('locked out user', async ({ page }) => {
    await login(
        page,
        users.lockedOutUser.username,
        users.lockedOutUser.password
    )
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
});