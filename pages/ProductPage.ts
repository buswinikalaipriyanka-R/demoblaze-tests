import { Page, Locator } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly productTitle: Locator;
    readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productTitle = page.locator('.name');
        this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
    }

    async addToCart() {
        await this.addToCartButton.click();
    }
}