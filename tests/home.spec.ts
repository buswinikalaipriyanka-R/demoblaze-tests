import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Demoblaze Home Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.goto();
    });

    test('Verify page title', async ({ page }) => {
        const homePage = new HomePage(page);
        await expect(homePage.pageTitle).toHaveText('PRODUCT STORE');
    });

    test('Verify products visible', async ({ page }) => {
        const homePage = new HomePage(page);
        await expect(homePage.firstProduct).toBeVisible();
    });

    test('Click first product', async ({ page }) => {
        const homePage = new HomePage(page);
        await page.waitForTimeout(2000);
        await homePage.clickFirstProduct();
        await page.waitForTimeout(2000);
        await expect(page).toHaveURL(/prod.html/);
    });

});