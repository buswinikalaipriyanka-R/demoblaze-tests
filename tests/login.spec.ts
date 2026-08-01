import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Demoblaze Login Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('Valid login', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('buswini123', 'Test123');
        await page.waitForTimeout(3000);
        await expect(page.locator('#nameofuser')).not.toHaveText;
    });

    test('Invalid login', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('wrong_user', 'wrong_pass');
        await expect(page.locator('#nameofuser')).not.toBeVisible();
    });

    test('Empty fields', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('', '');
        await expect(page.locator('#nameofuser')).not.toBeVisible();
    });

});