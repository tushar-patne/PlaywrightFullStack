import { Page, Locator } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly productName: Locator;
    private readonly quantityField: Locator;
    private readonly unitPrice: Locator;
    private readonly totalPrice: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.productName = page.locator('#content form table tbody tr td:nth-child(2) a');
        this.quantityField = page.locator('#content form table tbody tr td:nth-child(4) input[name^="quantity["]');
        this.unitPrice = page.locator('#content form table tbody tr td:nth-child(5)');
        this.totalPrice = page.locator('#content form table tbody tr td:nth-child(6)');
    }

    /**
     * Navigates directly to the shopping cart page via URL
     */
    async navigate(): Promise<void> {
        const appUrl = process.env.WEB_APP_URL || 'https://naveenautomationlabs.com/opencart';
        await this.page.goto(`${appUrl}/index.php?route=checkout/cart`);
    }

    /**
     * Checks whether the cart page has at least one product row
     * @returns Promise<boolean> - true if a product row is visible in the cart
     */
    async isCartPageExists(): Promise<boolean> {
        try {
            return await this.productName.first().isVisible();
        } catch (error) {
            console.log(`Error checking cart page: ${error}`);
            return false;
        }
    }

    /**
     * Returns the product name text from the first row of the cart table
     * @returns Promise<string> - product name
     */
    async getProductName(): Promise<string> {
        return (await this.productName.first().textContent()) || '';
    }

    /**
     * Returns the quantity value from the quantity input of the first cart row
     * @returns Promise<string> - quantity as a string
     */
    async getQuantity(): Promise<string> {
        return (await this.quantityField.first().inputValue()) || '';
    }

    /**
     * Returns the unit price text from the first cart row
     * @returns Promise<string> - unit price text (e.g. "$602.00")
     */
    async getUnitPrice(): Promise<string> {
        return ((await this.unitPrice.first().textContent()) || '').trim();
    }

    /**
     * Returns the total (line) price text from the first cart row
     * @returns Promise<string> - total price text (e.g. "$602.00")
     */
    async getTotalPrice(): Promise<string> {
        return ((await this.totalPrice.first().textContent()) || '').trim();
    }
}
