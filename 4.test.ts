import { test, expect } from "@playwright/test";

test("checkout produk", async ({ page }) => {
  //login
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();
  await expect(page).toHaveURL(/inventory.html/);

  //add to cart
  await page.locator("#add-to-cart-sauce-labs-bike-light").click();

  //open cart
  await page.locator(".shopping_cart_link").click();
  await expect(page).toHaveURL(/cart.html/);

  //verify the selected product
  await expect(page.locator(".inventory_item_name")).toHaveText(
    "Sauce Labs Bike Light",
  );
  await expect(page.locator(".cart_quantity")).toHaveText("1");
  await expect(page.locator(".inventory_item_price")).toHaveText("$9.99");

  //checkout
  await page.locator("#checkout").click();
  await expect(page).toHaveURL(/checkout-step-one.html/);
});
