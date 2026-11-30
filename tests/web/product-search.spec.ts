/**
 * Test Case: Product Search Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Search for a known product by name
 * 3) Verify the search results page is displayed
 * 4) Verify the expected product appears in the results
 * 5) Verify the displayed product name matches the search criteria
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Product Search Flow @master @sanity @regression @web', async ({
    homePage,
    searchResultsPage,
}) => {
    const { productName } = Helper.getProductDetails();

    await test.step('1) Search for the known product', async () => {
        await homePage.searchProduct(productName);
    });

    await test.step('2) Verify search results page is displayed', async () => {
        const hasResults = await searchResultsPage.isSearchResultsPageExists();
        expect(hasResults).toBeTruthy();
    });

    await test.step('3) Verify the expected product appears in results', async () => {
        const isInResults = await searchResultsPage.isProductInResults(productName);
        expect(isInResults).toBeTruthy();
    });

    await test.step('4) Verify all displayed product names contain the search term', async () => {
        const productNames = await searchResultsPage.getProductNames();
        expect(productNames.length).toBeGreaterThan(0);
        const allMatch = productNames.every(name =>
            name.toLowerCase().includes(productName.toLowerCase())
        );
        expect(allMatch).toBeTruthy();
    });

    console.log('✅ ✔️ Product Search completed successfully!');
});
