import { Page, Locator } from '@playwright/test'

export class ProductsPage {

    readonly page: Page;        // readonly property
    readonly pageTitle: Locator;    // readonly Locator properties
    readonly cartIcon: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {

        this.page = page;
        this.pageTitle = page.locator('.title');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');

    }

    async addProductToCart(productId: string) {
        await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click()
        // await this.page.locator(`[data-test="add-to-cart-sauce-labs-backpack"]`).click()
        // await this.page.locator(`[data-test="add-to-cart-sauce-labs-bike-light"]`).click()
    }

    // async addBackpackProductToCart() {
    //     await this.page.locator(`[data-test="add-to-cart-sauce-labs-backpack"]`).click()
    // }
    // async addBikelightProductToCart() {
    //     await this.page.locator(`[data-test="add-to-cart-sauce-labs-bike-light"]`).click()
    // }

    async removeProductFromCart(productId: string) {
        await this.page.locator(`[data-test="remove-${productId}"]`).click()
    }

    async openCart() {
        await this.cartIcon.click()
    }

    async logout() {
        await this.page.locator('#react-burger-menu-btn').click()
        await this.page.locator('#logout_sidebar_link').click()
    }


}

