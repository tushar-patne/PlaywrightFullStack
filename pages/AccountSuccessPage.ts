import { Page, Locator } from '@playwright/test';

export class AccountSuccessPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.locator('#content h1').filter({ hasText: 'Your Account Has Been Created!' });
    }

    /**
     * Checks whether the "Your Account Has Been Created!" heading is visible
     * @returns Promise<boolean> - true if the account creation success page is displayed
     */
    async isAccountCreatedPageExists(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible' });
            return await this.heading.isVisible();
        } catch (error) {
            console.log(`Error checking account success page: ${error}`);
            return false;
        }
    }

    /**
     * Returns the heading text from the success page
     * @returns Promise<string> - heading text content
     */
    async getHeadingText(): Promise<string> {
        return (await this.heading.textContent()) || '';
    }
}
