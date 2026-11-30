/**
 * Test Case: Logout Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to My Account → Login and authenticate
 * 2) Verify authentication success
 * 3) Click Logout from the My Account dropdown
 * 4) Verify the Account Logout confirmation page is displayed
 * 5) Click Continue and verify redirect to home; verify logged-out state
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Logout Flow @master @sanity @regression @web', async ({
    page,
    homePage,
    loginPage,
    myAccountPage,
    logoutPage,
}) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Navigate to login page and authenticate', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        await loginPage.login(email, password);
    });

    await test.step('2) Verify authentication success', async () => {
        const isMyAccountPage = await myAccountPage.isMyAccountPageExists();
        expect(isMyAccountPage).toBeTruthy();
    });

    await test.step('3) Click Logout from My Account dropdown', async () => {
        await myAccountPage.clickLogout();
    });

    await test.step('4) Verify Account Logout page is displayed', async () => {
        const isLogoutPage = await logoutPage.isLogoutPageExists();
        expect(isLogoutPage).toBeTruthy();
    });

    await test.step('5) Click Continue and verify redirect to home with logged-out state', async () => {
        await logoutPage.clickContinue();
        await expect(page).toHaveURL(/opencart/);
        const isLoggedOut = await homePage.isUserLoggedOut();
        expect(isLoggedOut).toBeTruthy();
    });

    console.log('✅ ✔️ Logout completed successfully!');
});
