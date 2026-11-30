import { Page, Locator } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly lnkMyAccount: Locator;
    private readonly lnkLogin: Locator;
    private readonly lnkRegister: Locator;
    private readonly txtSearch: Locator;
    private readonly btnSearch: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.lnkMyAccount = page.locator('#top-links a[title="My Account"]');
        this.lnkLogin = page.locator('#top-links ul.dropdown-menu a[href*="route=account/login"]');
        this.lnkRegister = page.locator('#top-links ul.dropdown-menu a[href*="route=account/register"]');
        this.txtSearch = page.locator('#search input[name="search"]');
        this.btnSearch = page.locator('#search button');
    }

    /**
     * Clicks the My Account dropdown toggle
     */
    async clickMyAccount(): Promise<void> {
        await this.lnkMyAccount.click();
    }

    /**
     * Clicks the Login option from the My Account dropdown
     */
    async clickLogin(): Promise<void> {
        await this.lnkLogin.click();
    }

    /**
     * Clicks the Register option from the My Account dropdown
     */
    async clickRegister(): Promise<void> {
        await this.lnkRegister.click();
    }

    /**
     * Types a product name in the search box and clicks Search
     * @param productName - The product name to search for
     */
    async searchProduct(productName: string): Promise<void> {
        await this.txtSearch.fill(productName);
        await this.btnSearch.click();
    }

    /**
     * Checks whether the user is in a logged-out state by opening the
     * My Account dropdown and verifying the Login link is visible.
     * @returns Promise<boolean> - true if the Login link is visible (user is logged out)
     */
    async isUserLoggedOut(): Promise<boolean> {
        try {
            await this.lnkMyAccount.click();
            return await this.lnkLogin.isVisible();
        } catch (error) {
            console.log(`Error checking logged-out state: ${error}`);
            return false;
        }
    }
}
