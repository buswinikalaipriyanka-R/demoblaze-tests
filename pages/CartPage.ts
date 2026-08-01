import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartItems: Locator;
    readonly placeOrderButton: Locator;
    readonly nameInput: Locator;
    readonly purchaseButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartItems = page.locator('.success');
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
        this.nameInput = page.locator('#name');
        this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
        this.successMessage = page.locator('.sweet-alert h2');
    }

    async placeOrder(name: string) {
        await this.placeOrderButton.click();
        await this.nameInput.fill(name);
        await this.purchaseButton.click();
    }
}