/**
 * Test Case: User Registration Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to My Account → Register
 * 2) Verify registration page is displayed
 * 3) Fill registration form with dynamically generated data
 * 4) Accept Privacy Policy and submit
 * 5) Verify "Your Account Has Been Created!" confirmation
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('User Registration Flow @master @sanity @regression @web', async ({
    homePage,
    registerPage,
    accountSuccessPage,
}) => {
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = RandomDataUtil.getEmail();
    const telephone = RandomDataUtil.getPhoneNumber();
    const password = RandomDataUtil.getPassword(10);

    await test.step('1) Navigate to My Account → Register', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
    });

    await test.step('2) Verify registration page is displayed', async () => {
        const isRegisterPage = await registerPage.isRegisterPageExists();
        expect(isRegisterPage).toBeTruthy();
    });

    await test.step('3) Fill registration form with generated data and submit', async () => {
        await registerPage.register({
            firstName,
            lastName,
            email,
            telephone,
            password,
            confirmPassword: password,
        });
    });

    await test.step('4) Verify account created confirmation is displayed', async () => {
        const isSuccess = await accountSuccessPage.isAccountCreatedPageExists();
        expect(isSuccess).toBeTruthy();
    });

    await test.step('5) Verify confirmation heading text', async () => {
        const headingText = await accountSuccessPage.getHeadingText();
        expect(headingText).toContain('Your Account Has Been Created!');
    });

    console.log('✅ ✔️ User Registration completed successfully!');
});
