import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';

test.describe('Demoblaze Product Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.waitForTimeout(2000);
    });

    test('Verify product title', async ({ page }) => {
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        await homePage.clickFirstProduct();
        await page.waitForTimeout(2000);
        await expect(productPage.productTitle).toBeVisible();
    });

    test('Add product to cart', async ({ page }) => {
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        await homePage.clickFirstProduct();
        await page.waitForTimeout(2000);
        await productPage.addToCart();
        await page.waitForTimeout(2000);
        // Alert accept பண்றோம்
        page.on('dialog', dialog => dialog.accept());
    });
});