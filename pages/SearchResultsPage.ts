import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly productNames: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.productNames = page.locator('#content .product-layout .caption h4 a');
    }

    /**
     * Checks whether at least one product result is visible on the results page
     * @returns Promise<boolean> - true if search results are displayed
     */
    async isSearchResultsPageExists(): Promise<boolean> {
        try {
            return await this.productNames.first().isVisible();
        } catch (error) {
            console.log(`Error checking search results page: ${error}`);
            return false;
        }
    }

    /**
     * Returns the text content of all product name links displayed in the results
     * @returns Promise<string[]> - array of product name strings
     */
    async getProductNames(): Promise<string[]> {
        return await this.productNames.allTextContents();
    }

    /**
     * Checks whether a product whose name contains the given string is in the results
     * @param productName - Partial or full product name to look for
     * @returns Promise<boolean> - true if a matching product is found
     */
    async isProductInResults(productName: string): Promise<boolean> {
        const names = await this.getProductNames();
        return names.some(name => name.toLowerCase().includes(productName.toLowerCase()));
    }

    /**
     * Clicks the first product whose name contains the given string
     * @param productName - Partial or full product name to click
     */
    async clickProduct(productName: string): Promise<void> {
        await this.productNames.filter({ hasText: productName }).first().click();
    }
}
