import { Page, Locator, expect } from '@playwright/test'

export class CheckoutPage {

    readonly page: Page;

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;

    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly errorMessage: Locator;

    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly subtotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;
    readonly finishButton: Locator;

    readonly confirmationMessage: Locator;
    readonly confirmationDescription: Locator;
    readonly backToProductsButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');

        this.continueButton = page.locator('[data-test="continue"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.errorMessage = page.locator('[data-test="error"]');

        this.productName = page.locator('.inventory_item_name');
        this.productPrice = page.locator('.inventory_item_price');
        this.subtotal = page.locator('.summary_subtotal_label');
        this.tax = page.locator('.summary_tax_label');
        this.total = page.locator('.summary_total_label');
        this.finishButton = page.locator('[data-test="finish"]');

        this.confirmationMessage = page.locator('.complete-header');
        this.confirmationDescription = page.locator('.complete-text');
        this.backToProductsButton = page.locator('[data-test="back-to-products"]');

    }


    async enterCustomerDetails(firstName: string, lastName: string, postalCode: string) {
        await this.firstName.fill(firstName);
        await this.page.waitForTimeout(1000);
        await this.lastName.fill(lastName);
        await this.page.waitForTimeout(1000);
        await this.postalCode.fill(postalCode);
        await this.page.waitForTimeout(1000);
    }

    async continueCheckout() {
        await this.continueButton.click();
    }

    async finishOrder() {
        await this.finishButton.click();
    }

    async backToProducts() {
        await this.backToProductsButton.click()
    }

    async verifyURL(URL: string | RegExp){
        await expect(this.page).toHaveURL(URL)
    }

    async logout() {
        await this.page.locator('#react-burger-menu-btn').click()
        await this.page.locator('#logout_sidebar_link').click()
    }

}



// Vehicle - properties and behaviours

// Start
// Stop
// Speed

// Car and Bike












