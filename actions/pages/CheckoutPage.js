const { Page, Locator, test, expect } = require('@playwright/test');
const checkoutSelectors = require('../selectors/CheckoutSelec.json');

class CheckoutPage{

     constructor(page) {
    this.page = page;
  }

  get cart(){
    return this.page.locator(checkoutSelectors.cartL);
  }

  get checkoutB(){
    return this.page.locator(checkoutSelectors.chekoutB);
  }


  async checkoutEmpty() {
        await test.step('Click cart button', async () => {
            await this.cart.click();
        }, { box: true });
        await test.step('click checkout button', async () => {
            await expect(this.checkoutB).not.toBeEnabled();
        }, { box: true });
    }

  
}
module.exports={ CheckoutPage }

