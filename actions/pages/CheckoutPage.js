const { Page, Locator, test, expect } = require('@playwright/test');
const checkoutSelectors = require('../selectors/CheckoutSelec.json');

class CheckoutPage{

     constructor(page) {
    this.page = page;
  }

  get cart(){
    return this.locator(checkoutSelectors.cartL);
  }

  get checkoutB(){
    return this.page.locator(checkoutSelectors.chekoutB);
  }

  
}