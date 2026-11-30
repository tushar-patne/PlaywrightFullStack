import { Page, Locator } from '@playwright/test';

export class ProductDetailPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly availability: Locator;
    private readonly txtQuantity: Locator;
    private readonly btnAddToCart: Locator;
    private readonly alertSuccess: Locator;
    private readonly lnkCartInAlert: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.locator('#content h1');
        this.availability = page.locator('#content li').filter({ hasText: 'Availability:' });
        this.txtQuantity = page.locator('#input-quantity');
        this.btnAddToCart = page.locator('#button-cart');
        this.alertSuccess = page.locator('.alert.alert-success.alert-dismissible');
        this.lnkCartInAlert = page.locator('.alert.alert-success.alert-dismissible a[href*="route=checkout/cart"]');
    }

    /**
     * Verifies that the product detail page h1 heading is visible
     * @returns Promise<boolean> - true if the product detail page is displayed
     */
    async isProductDetailPageExists(): Promise<boolean> {
        await this.heading.waitFor({ state: 'visible' });
        return true;
    }

    async getAvailability(): Promise<string> {
        return (await this.availability.textContent())?.trim() || '';
    }

    /**
     * Returns the product title from the h1 heading
     * @returns Promise<string> - product name text
     */
    async getProductTitle(): Promise<string> {
        return (await this.heading.textContent()) || '';
    }

    /**
     * Clears and sets the quantity input to the given value
     * @param quantity - Quantity string to enter
     */
    async setQuantity(quantity: string): Promise<void> {
        await this.txtQuantity.fill(quantity);
    }

    /**
     * Sets the quantity and clicks the Add to Cart button, then waits for the
     * success alert to become visible.
     * @param quantity - Quantity to add (defaults to '1')
     */
    async addToCart(quantity: string = '1'): Promise<void> {
        try {
            await this.txtQuantity.fill(quantity);
            await this.btnAddToCart.click();
            await this.alertSuccess.waitFor({ state: 'visible' });
        } catch (error) {
            console.log(`Error adding product to cart: ${error}`);
            throw error;
        }
    }

    /**
     * Checks whether the success alert is visible after adding to cart
     * @returns Promise<boolean> - true if the success alert is displayed
     */
    async isAddToCartSuccessVisible(): Promise<boolean> {
        try {
            return await this.alertSuccess.isVisible();
        } catch (error) {
            console.log(`Error checking success alert: ${error}`);
            return false;
        }
    }

    /**
     * Returns the full text of the success alert message
     * @returns Promise<string> - success alert text content
     */
    async getSuccessAlertText(): Promise<string> {
        return (await this.alertSuccess.textContent()) || '';
    }

    /**
     * Clicks the "shopping cart" link inside the success alert to navigate to the cart page
     */
    async clickShoppingCartLinkInAlert(): Promise<void> {
        await this.lnkCartInAlert.click();
    }
}
