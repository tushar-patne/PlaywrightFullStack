import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly txtEmail: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly alertDanger: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.txtEmail = page.locator('#input-email');
        this.txtPassword = page.locator('#input-password');
        this.btnLogin = page.locator('input[type="submit"][value="Login"]');
        this.alertDanger = page.locator('.alert.alert-danger.alert-dismissible');
    }

    /**
     * Verifies that the Login page (Returning Customer section) is displayed
     * @returns Promise<boolean> - true if the login page heading is visible
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            return await this.page.getByRole('heading', { name: 'Returning Customer' }).isVisible();
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /**
     * Fills the email and password fields and clicks the Login button
     * @param email - Customer email address
     * @param password - Customer password
     */
    async login(email: string, password: string): Promise<void> {
        if (email.trim()) {
            await this.txtEmail.fill(email);
        }
        if (password.trim()) {
            await this.txtPassword.fill(password);
        }
        await this.btnLogin.click();
    }

    /**
     * Returns the full text content of the danger alert
     * @returns Promise<string> - warning message text
     */
    async getWarningMessage(): Promise<string> {
        return (await this.alertDanger.textContent()) || '';
    }

    /**
     * Checks whether the danger/warning alert is visible on the page
     * @returns Promise<boolean> - true if the warning alert is displayed
     */
    async isWarningMessageVisible(): Promise<boolean> {
        try {
            return await this.alertDanger.isVisible();
        } catch (error) {
            console.log(`Error checking warning message: ${error}`);
            return false;
        }
    }
}
