import { BasePage } from './BasePage';
import {Page, Locator, expect} from '@playwright/test'

// What is the difference between Page and Locator?
// Page represents the browser tab 
// Locator represents an element inside the browser tab

// Purpose: Entry point - authentication

export class LoginPage extends BasePage {

    private readonly username: Locator;   // readonly Locator properties
    private readonly password: Locator;
    private readonly loginButton: Locator;
    private readonly errorMessage: Locator;

    // readonly -  we cannot reassign this property after it has been initialized

    // const message = "Hello World" string

    constructor(page: Page) {    // a special method

        super(page);

        this.username = page.locator('[data-test="username"]');
        // page.locator - identifies an element on the webpage
        // [data-test="username"]   - is a CSS attribute selector

        this.password = page.locator('[data-test="password"]');

        this.loginButton = page.locator('[data-test="login-button"]');

        this.errorMessage = page.locator('[data-test="error"]')

        // What have we done here?
        // We are identifying and storing the locators 

    }

    // // Methods : Actual actions will happen inside our methods
    // async navigate() {    // purpose - open the saucedemo application
    //     await this.page.goto('https://www.saucedemo.com/');    // hardcoded URL https://www.saucedemo.com/
    // }

    // // Why async?   navigation is an asynchronous operation

    // async enterUsername(username: string) {
    //     await this.username.fill(username)
    // }

    // async enterPassword(password: string) {
    //     await this.password.fill(password)
    // }

    // async clickLogin() {
    //     await this.loginButton.click()
    // }


    // async login(username: string, password: string) {    // key method -  a composite method 
    //     await this.enterUsername(username);
    //     await this.enterPassword(password);
    //     await this.clickLogin()
    // }

    async enterUsername(username: string) {
        await this.fillInput(this.username, username)
    }

    async enterPassword(password: string) {
        await this.fillInput(this.password, password)
    }

    async clickLogin() {
        await this.clickElement(this.loginButton)
    }

     async login(username: string, password: string) {    // key method -  a composite method 
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin()
    }


    override async verifyURL() {

        await expect(this.page).toHaveURL('https://www.saucedemo.com/')
        
    }

    //  async verifyPage(url: string) {

    //     await expect(this.page).toHaveURL(url)
        
    // }


    // Method reusability 
}