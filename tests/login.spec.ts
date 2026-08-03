import { test, expect } from '@playwright/test'

const expectedInventory = 6;

test('standard user logs in reaches the inventory page', async ({ page }) => {
    await page.goto('/'); //Base URL
    //Login - TODO: Convert login from hardcoded to configured
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    //Confirm page URL and expected inventory amount exists
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId('inventory-item')).toHaveCount(expectedInventory);
});