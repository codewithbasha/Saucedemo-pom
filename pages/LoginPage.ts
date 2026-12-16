import { Page, Locator } from '@playwright/test'

// What is the difference between Page and Locator?
// Page represents the browser tab 
// Locator represents an element inside the browser tab

// Purpose: Entry point - authentication

export class LoginPage {

    private readonly page: Page;   // Page is TypeScript data type
    private readonly username: Locator;   // readonly Locator properties
    private readonly password: Locator;
    readonly loginButton: Locator;
    private readonly errorMessage: Locator;

    // readonly -  we cannot reassign this property after it has been initialized

    // const message = "Hello World" string

    constructor(page: Page) {    // a special method

        this.page = page;

        // this.username = page.locator('[data-test="username"]');
        this.username = page.locator('#user-name')
        // page.locator - identifies an element on the webpage
        // [data-test="username"]   - is a CSS attribute selector

        this.password = page.locator('[data-test="password"]');

        this.loginButton = page.locator('[data-test="login-button"]');

        this.errorMessage = page.locator('[data-test="error"]')

        // What have we done here?
        // We are identifying and storing the locators 

    }

    // Methods : Actual actions will happen inside our methods
    async navigate() {    // purpose - open the saucedemo application
        await this.page.goto('https://www.saucedemo.com/');    // hardcoded URL https://www.saucedemo.com/
    }

    // Why async?   navigation is an asynchronous operation

    async enterUsername(username: string) {
        await this.username.fill(username)
    }

    async enterPassword(password: string) {
        await this.password.fill(password)
    }

    async clickLogin() {
        await this.loginButton.click()
    }


        async login(username: string, password: string) {    // key method -  a composite method 
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin()
    }

    // Method reusability 

    // Locators and Action Methods 
}