import { Page, Locator, expect} from '@playwright/test'
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage{

    
    readonly pageTitle: Locator;    // readonly Locator properties
    readonly cartIcon: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {

        super(page);

        this.pageTitle = page.locator('.title');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');

    }

    async addProductToCart(product: string) {
        const addButton = this.page.locator(`[data-test="add-to-cart-${product}"]`)
       
        await this.clickElement(addButton);
        // await this.page.locator(`[data-test="add-to-cart-sauce-labs-backpack"]`).click()
        // await this.page.locator(`[data-test="add-to-cart-sauce-labs-bike-light"]`).click()
    }

    // async addBackpackProductToCart() {
    //     await this.page.locator(`[data-test="add-to-cart-sauce-labs-backpack"]`).click()
    // }
    // async addBikelightProductToCart() {
    //     await this.page.locator(`[data-test="add-to-cart-sauce-labs-bike-light"]`).click()
    // }

    async removeProductFromCart(product: string) {
        const removeButton = this.page.locator(`[data-test="remove-${product}"]`)
        await this.clickElement(removeButton);
    }

    async openCart() {
        await this.clickElement(this.cartIcon)
    }

    override async verifyURL() {

        await expect(this.page).toHaveURL(/inventory/)

    }
}

