import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly firstProduct: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('.navbar-brand');
        this.firstProduct = page.locator('.card-title a').first();
        this.cartLink = page.getByRole('link', { name: 'Cart' });
    }

    async goto() {
        await this.page.goto('/');
    }

    async clickFirstProduct() {
        await this.firstProduct.click();
    }

    async goToCart() {
        await this.cartLink.click();
    }
}