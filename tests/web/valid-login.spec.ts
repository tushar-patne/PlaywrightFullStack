/**
 * Test Case: Valid Login Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to My Account → Login
 * 2) Verify login page is displayed
 * 3) Enter valid credentials and submit
 * 4) Verify successful authentication and My Account dashboard
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Valid Login Flow @master @sanity @regression @web', async ({
    homePage,
    loginPage,
    myAccountPage,
}) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Navigate to My Account → Login', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
    });

    await test.step('2) Verify login page is displayed', async () => {
        const isLoginPage = await loginPage.isLoginPageExists();
        expect(isLoginPage).toBeTruthy();
    });

    await test.step('3) Enter valid credentials and submit', async () => {
        await loginPage.login(email, password);
    });

    await test.step('4) Verify My Account dashboard is displayed', async () => {
        const isMyAccountPage = await myAccountPage.isMyAccountPageExists();
        expect(isMyAccountPage).toBeTruthy();
    });

    console.log('✅ ✔️ Valid Login completed successfully!');
});
