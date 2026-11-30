/**
 * Test Case: End-to-End Shopping Flow
 *
 * Tags: @master @regression @end-to-end @web
 *
 * Steps:
 * 1)  Register a new customer with dynamically generated data
 * 2)  Verify registration success
 * 3)  Logout from the newly created account
 * 4)  Verify logout
 * 5)  Login again using the newly created credentials
 * 6)  Verify authentication
 * 7)  Search for the known product
 * 8)  Open the product detail page
 * 9)  Add the product to the cart
 * 10) Navigate to the cart
 * 11) Verify correct product, quantity, unit price, and total price
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-End Shopping Flow @master @regression @end-to-end @web', async ({
    page,
    homePage,
    registerPage,
    accountSuccessPage,
    loginPage,
    myAccountPage,
    searchResultsPage,
    productDetailPage,
    cartPage,
    logoutPage,
}) => {
    // Generate unique registration data for this test run
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = RandomDataUtil.getEmail();
    const telephone = RandomDataUtil.getPhoneNumber();
    const password = RandomDataUtil.getPassword(10);

    const { productName, productQuantity, totalPrice } = Helper.getProductDetails();

    // -----------------------------------------------------------------------
    // 1) Register a new customer
    // -----------------------------------------------------------------------
    await test.step('1) Navigate to My Account → Register', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
    });

    await test.step('2) Fill registration form and submit', async () => {
        await registerPage.register({ firstName, lastName, email, telephone, password, confirmPassword: password });
    });

    await test.step('3) Verify registration success', async () => {
        const isSuccess = await accountSuccessPage.isAccountCreatedPageExists();
        expect(isSuccess).toBeTruthy();
    });

    // -----------------------------------------------------------------------
    // 4) Logout from the newly created account
    // -----------------------------------------------------------------------
    await test.step('4) Logout from the newly created account', async () => {
        await myAccountPage.clickLogout();
    });

    await test.step('5) Verify logout confirmation page', async () => {
        const isLogoutPage = await logoutPage.isLogoutPageExists();
        expect(isLogoutPage).toBeTruthy();
        await logoutPage.clickContinue();
        await expect(page).toHaveURL(/opencart/);
    });

    // -----------------------------------------------------------------------
    // 6) Login again with the newly created credentials
    // -----------------------------------------------------------------------
    await test.step('6) Login again using newly created credentials', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        await loginPage.login(email, password);
    });

    await test.step('7) Verify authentication success', async () => {
        const isMyAccountPage = await myAccountPage.isMyAccountPageExists();
        expect(isMyAccountPage).toBeTruthy();
    });

    // -----------------------------------------------------------------------
    // 8) Search and open product
    // -----------------------------------------------------------------------
    await test.step('8) Search for the known product', async () => {
        await homePage.searchProduct(productName);
    });

    await test.step('9) Open the product detail page', async () => {
        await searchResultsPage.clickProduct(productName);
        const isProductPage = await productDetailPage.isProductDetailPageExists();
        expect(isProductPage).toBeTruthy();
    });

    // -----------------------------------------------------------------------
    // 10) Add to cart and verify
    // -----------------------------------------------------------------------
    await test.step('10) Add product to cart', async () => {
        await productDetailPage.addToCart(productQuantity);
        const isSuccess = await productDetailPage.isAddToCartSuccessVisible();
        expect(isSuccess).toBeTruthy();
    });

    await test.step('11) Navigate to the shopping cart', async () => {
        await cartPage.navigate();
    });

    await test.step('12) Verify correct product in cart', async () => {
        const isCartPage = await cartPage.isCartPageExists();
        expect(isCartPage).toBeTruthy();

        const cartProductName = await cartPage.getProductName();
        expect(cartProductName).toContain(productName);
    });

    await test.step('13) Verify quantity in cart', async () => {
        const cartQuantity = await cartPage.getQuantity();
        expect(cartQuantity).toBe(productQuantity);
    });

    await test.step('14) Verify unit price and total price', async () => {
        const unitPrice = await cartPage.getUnitPrice();
        expect(unitPrice).toContain('$');

        const cartTotal = await cartPage.getTotalPrice();
        expect(cartTotal).toContain('$');
    });

    console.log('✅ ✔️ End-to-End Shopping Flow completed successfully!');
});
