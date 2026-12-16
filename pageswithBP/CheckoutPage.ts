import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {

    // Customer Information
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly errorMessage: Locator;

    // Order Overview
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly subtotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;
    readonly finishButton: Locator;

    // Confirmation
    readonly confirmationMessage: Locator;
    readonly confirmationDescription: Locator;
    readonly backToProductsButton: Locator;

    constructor(page: Page) {

        super(page);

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
        await this.fillInput(this.firstName, firstName)
        await this.fillInput(this.lastName, lastName)
        await this.fillInput(this.postalCode, postalCode)
    }

    async continueCheckout() {
        await this.clickElement(this.continueButton)
    }

    async finishOrder() {
        await this.clickElement(this.finishButton)
    }

    async backToProducts() {
        await this.clickElement(this.backToProductsButton)
    }

    async verifyURL(): Promise<void> {
        await expect(this.page).toHaveURL(/checkout-step-one.html/)
    }
}





// Vehicle - properties and behaviours

// Start
// Stop
// Speed

// Car and Bike












