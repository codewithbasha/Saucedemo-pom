import { Page, Locator } from '@playwright/test'

export abstract class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {

        this.page = page;

    }


    async navigate(url: string) {
        await this.page.goto(url);
    }


    async takeScreenshot(name: string) {

        await this.page.screenshot(
            {
                path: `${name}.png`
            }
        )
    }

    abstract verifyURL(): Promise<void>;

    // async verifyPage(){
    //     console.log('Verifying application page')
    // }

    // Reusable click method
    async clickElement(locator: Locator) {

        await locator.click();

    }

    // Reusable fill method
    async fillInput(locator: Locator, value: string) {
        await locator.fill(value)
    }

    async selectDropdown() {

    }

    async getElementText(locator: Locator) {
        return await locator.allInnerTexts()

    }

    async logout(){
        await this.page.locator('#react-burger-menu-btn').click()
        await this.page.locator('#logout_sidebar_link').click()
    }

}

// Access Modifier - public protected private