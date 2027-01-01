// Page object for the SauceDemo products (inventory) page
export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  // Choose a sort option: 'az', 'za', 'lohi' (price low to high), 'hilo' (price high to low)
  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  // Read all product prices as numbers, e.g. "$29.99" -> 29.99
  async getPrices() {
    const texts = await this.productPrices.allTextContents();
    return texts.map(text => parseFloat(text.replace('$', '')));
  }

  // Read all product names, in the order they appear on the page
  async getNames() {
    return await this.productNames.allTextContents();
  }

  // Read the name and price of the product at a given position (0 = first)
  async getProductAt(index) {
    const name = await this.productNames.nth(index).textContent();
    const price = await this.productPrices.nth(index).textContent();
    return { name, price };
  }

  // Click a product name to open its details page
  async openProductAt(index) {
    await this.productNames.nth(index).click();
  }

  // Add a product to the cart by its id, e.g. 'sauce-labs-backpack' or 'sauce-labs-bike-light'
  async addToCart(productId) {
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  // Open the cart page
  async goToCart() {
    await this.cartLink.click();
  }
}
module.exports={ InventoryPage }