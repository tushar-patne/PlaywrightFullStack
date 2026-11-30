/**
 * Test Case: Invalid Login Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to My Account → Login
 * 2) Enter invalid credentials and submit
 * 3) Verify the warning/error message is displayed
 * 4) Verify the user is not authenticated (login page still visible)
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';

test('Invalid Login Flow @master @sanity @regression @web', async ({
    homePage,
    loginPage,
}) => {
    await test.step('1) Navigate to My Account → Login', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
    });

    await test.step('2) Enter invalid credentials and submit', async () => {
        await loginPage.login('invalid.user@xyz.com', 'WrongPassword123');
    });

    await test.step('3) Verify the warning message is displayed', async () => {
        const isWarningVisible = await loginPage.isWarningMessageVisible();
        expect(isWarningVisible).toBeTruthy();
    });

    await test.step('4) Verify warning message contains expected text', async () => {
        const warningText = await loginPage.getWarningMessage();
        expect(warningText).toContain('Warning: No match for E-Mail Address and/or Password.');
    });

    await test.step('5) Verify user is not authenticated (login page still shown)', async () => {
        const isLoginPage = await loginPage.isLoginPageExists();
        expect(isLoginPage).toBeTruthy();
    });

    console.log('✅ ✔️ Invalid Login verification completed successfully!');
});
