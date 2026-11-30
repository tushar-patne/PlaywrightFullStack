import { Page, Locator } from '@playwright/test';

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtConfirmPassword: Locator;
    private readonly chkPrivacyPolicy: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.txtFirstName = page.locator('#input-firstname');
        this.txtLastName = page.locator('#input-lastname');
        this.txtEmail = page.locator('#input-email');
        this.txtTelephone = page.locator('#input-telephone');
        this.txtPassword = page.locator('#input-password');
        this.txtConfirmPassword = page.locator('#input-confirm');
        this.chkPrivacyPolicy = page.locator('input[type="checkbox"][name="agree"]');
        this.btnContinue = page.locator('input[type="submit"][value="Continue"]');
    }

    /**
     * Verifies that the Register Account page heading is visible
     * @returns Promise<boolean> - true if the register page is displayed
     */
    async isRegisterPageExists(): Promise<boolean> {
        try {
            return await this.page.getByRole('heading', { name: 'Register Account' }).isVisible();
        } catch (error) {
            console.log(`Error checking register page: ${error}`);
            return false;
        }
    }

    /**
     * Fills all registration form fields, accepts the Privacy Policy, and submits
     * @param data - Registration form data object
     */
    async register(data: {
        firstName: string;
        lastName: string;
        email: string;
        telephone: string;
        password: string;
        confirmPassword: string;
    }): Promise<void> {
        try {
            await this.txtFirstName.fill(data.firstName);
            await this.txtLastName.fill(data.lastName);
            await this.txtEmail.fill(data.email);
            await this.txtTelephone.fill(data.telephone);
            await this.txtPassword.fill(data.password);
            await this.txtConfirmPassword.fill(data.confirmPassword);
            await this.chkPrivacyPolicy.check();
            await this.btnContinue.click();
        } catch (error) {
            console.log(`Error during registration: ${error}`);
            throw error;
        }
    }
}
