import { Page, Locator } from '@playwright/test';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.locator('#content h1');
        this.btnContinue = page.locator('#content a.btn.btn-primary');
    }

    /**
     * Verifies that the "Account Logout" page is displayed
     * @returns Promise<boolean> - true if the logout confirmation page is visible
     */
    async isLogoutPageExists(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible' });
            const text = await this.heading.textContent();
            return (text || '').includes('Account Logout');
        } catch (error) {
            console.log(`Error checking logout page: ${error}`);
            return false;
        }
    }

    /**
     * Clicks the Continue button on the logout confirmation page
     */
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
    }
}
