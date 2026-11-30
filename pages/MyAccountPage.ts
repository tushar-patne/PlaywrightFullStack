import { Page, Locator } from '@playwright/test';

export class MyAccountPage {
    private readonly page: Page;

    // Locators
    private readonly headingMyAccount: Locator;
    private readonly lnkMyAccountDropdown: Locator;
    private readonly lnkLogout: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingMyAccount = page.locator('#content h2').filter({ hasText: 'My Account' });
        this.lnkMyAccountDropdown = page.locator('#top-links a[title="My Account"]');
        this.lnkLogout = page.locator('#top-links ul.dropdown-menu a[href*="route=account/logout"]');
    }

    /**
     * Verifies that the authenticated My Account dashboard is visible
     * @returns Promise<boolean> - true if "My Account" h2 heading is visible
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            return await this.headingMyAccount.isVisible();
        } catch (error) {
            console.log(`Error checking My Account page: ${error}`);
            return false;
        }
    }

    /**
     * Opens the My Account dropdown in the top navigation bar
     */
    async clickMyAccount(): Promise<void> {
        await this.lnkMyAccountDropdown.click();
    }

    /**
     * Opens the My Account dropdown and clicks Logout
     */
    async clickLogout(): Promise<void> {
        await this.lnkMyAccountDropdown.click();
        await this.lnkLogout.waitFor({ state: 'visible' });
        await this.lnkLogout.click();
        // Wait for navigation to logout confirmation page
        await this.page.waitForURL('**/route=account/logout**', { timeout: 10000 }).catch(() => {});
    }
}
