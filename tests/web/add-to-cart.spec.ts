/**
 * Test Case: Add Product to Cart
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Search for the known product
 * 2) Click on the product to open its detail page
 * 3) Verify the product detail page is displayed
 * 4) Add the product to the cart with the expected quantity
 * 5) Verify the success confirmation message
 * 6) Navigate to the shopping cart
 * 7) Verify the product is present in the cart with the correct quantity
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Add Product to Cart @master @sanity @regression @web', async ({
    homePage,
    searchResultsPage,
    productDetailPage,
    cartPage,
}) => {
    const { productName, productQuantity } = Helper.getProductDetails();

    await test.step('1) Search for the product', async () => {
        await homePage.searchProduct(productName);
    });

    await test.step('2) Click on the product from search results', async () => {
        await searchResultsPage.clickProduct(productName);
    });

    await test.step('3) Verify the product detail page is displayed', async () => {
        const isProductPage = await productDetailPage.isProductDetailPageExists();
        expect(isProductPage).toBeTruthy();
        const title = await productDetailPage.getProductTitle();
        expect(title).toContain(productName);
        const availability = await productDetailPage.getAvailability();
        expect(availability).toContain('In Stock');
    });

    await test.step('4) Add product to cart with expected quantity', async () => {
        await productDetailPage.addToCart(productQuantity);
    });

    await test.step('5) Verify the success confirmation is displayed', async () => {
        const isSuccess = await productDetailPage.isAddToCartSuccessVisible();
        expect(isSuccess).toBeTruthy();
        const alertText = await productDetailPage.getSuccessAlertText();
        expect(alertText).toContain(productName);
    });

    await test.step('6) Navigate to the shopping cart', async () => {
        await cartPage.navigate();
    });

    await test.step('7) Verify the product is in the cart with correct quantity', async () => {
        const isCartPage = await cartPage.isCartPageExists();
        expect(isCartPage).toBeTruthy();

        const cartProductName = await cartPage.getProductName();
        expect(cartProductName).toContain(productName);

        const cartQuantity = await cartPage.getQuantity();
        expect(cartQuantity).toBe(productQuantity);
    });

    console.log('✅ ✔️ Add Product to Cart completed successfully!');
});
