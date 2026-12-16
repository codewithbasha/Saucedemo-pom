import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    

    readonly pageTitle: Locator;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {

        super(page);

        this.pageTitle = page.locator('.title');
        this.productName = page.locator('.inventory_item_name');
        this.productPrice = page.locator('.inventory_item_price');
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('data-test="continue-shopping"');

    }

    async clickCheckout() {
        await this.clickElement(this.checkoutButton)
    }

    async continueShopping() {
        await this.clickElement(this.continueShoppingButton)
    }

    override async verifyURL(): Promise<void> {
       await expect(this.page).toHaveURL(/cart/)
    }

}
