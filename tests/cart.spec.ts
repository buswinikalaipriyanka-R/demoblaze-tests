import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test.describe('Demoblaze Cart Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('buswini123', 'Test123');
        await page.waitForTimeout(3000);

        // JavaScript-ஆல modal force close பண்றோம்!
        await page.evaluate(() => {
            const modal = document.getElementById('logInModal');
            if (modal) {
                modal.classList.remove('show');
                modal.style.display = 'none';
            }
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) backdrop.remove();
        });
        await page.waitForTimeout(1000);

        // Product page directly போகிறோம்
        await page.goto('https://www.demoblaze.com/prod.html?idp_=1');
        await page.waitForTimeout(2000);

        // Add to cart
        const productPage = new ProductPage(page);
        page.on('dialog', dialog => dialog.accept());
        await productPage.addToCart();
        await page.waitForTimeout(2000);

        // Cart page போகிறோம்
        await page.goto('https://www.demoblaze.com/cart.html');
        await page.waitForTimeout(2000);
    });

    test('Verify cart item', async ({ page }) => {
        const cartPage = new CartPage(page);
        await expect(cartPage.cartItems.first()).toBeVisible();
    });

    test('Place order', async ({ page }) => {
        const cartPage = new CartPage(page);
        await cartPage.placeOrder('Priyanka');
        await page.waitForTimeout(3000);
        await expect(page.locator('h2.sweet-alert, .sweet-alert h2, #orderModal'))
            .toBeVisible();
    });

});