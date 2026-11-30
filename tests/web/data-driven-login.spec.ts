/**
 * Test Case: Login Flow — Data Driven using External JSON File
 *
 * Tags: @master @regression @datadriven @web
 *
 * Loads test rows from testdata/opencart_logindata.json.
 * One independent test is generated per data row.
 * Validates login success or failure based on the "expected" field.
 *
 * Data schema per row:
 *   testName : string  — descriptive scenario name
 *   email    : string  — login email (blank/whitespace → field left empty)
 *   password : string  — login password (blank/whitespace → field left empty)
 *   expected : "success" | "failure"
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';
import path from 'path';

// Load data rows from the external JSON file at module load time
const loginData: Array<{
    testName: string;
    email: string;
    password: string;
    expected: string;
}> = DataProvider.readJson(path.resolve(__dirname, '../../testdata/opencart_logindata.json'));

for (const data of loginData) {
    test(
        `${data.testName} [${data.email === '${APP_EMAIL}' ? 'configured email' : data.email.trim() || 'blank email'}] @master @regression @datadriven @web`,
        async ({ homePage, loginPage, myAccountPage }) => {
            const email = data.email === '${APP_EMAIL}' ? process.env.APP_EMAIL || '' : data.email;
            const password = data.password === '${APP_PASSWORD}' ? process.env.APP_PASSWORD || '' : data.password;

            await test.step('1) Navigate to My Account → Login', async () => {
                await homePage.clickMyAccount();
                await homePage.clickLogin();
            });

            await test.step('2) Enter credentials and submit', async () => {
                await loginPage.login(email, password);
            });

            if (data.expected === 'success') {
                await test.step('3) Verify login is successful — My Account page displayed', async () => {
                    const isMyAccountPage = await myAccountPage.isMyAccountPageExists();
                    expect(isMyAccountPage).toBeTruthy();
                });
            } else {
                await test.step('3) Verify login fails — warning message or login page displayed', async () => {
                    // OpenCart shows the warning for invalid credentials.
                    // For blank email/password, the page may reload without a warning alert
                    // but the user is still NOT authenticated (login page is still shown).
                    const isWarningVisible = await loginPage.isWarningMessageVisible();
                    const isStillOnLoginPage = await loginPage.isLoginPageExists();
                    // Either a warning is displayed OR the login page is still shown (not logged in)
                    expect(isWarningVisible || isStillOnLoginPage).toBeTruthy();
                    if (isWarningVisible) {
                        const warningText = await loginPage.getWarningMessage();
                        expect(warningText).toContain('Warning: No match for E-Mail Address and/or Password.');
                    }
                });
            }

            console.log(`✅ ✔️ Data-Driven Login [${data.testName}] completed successfully!`);
        }
    );
}
