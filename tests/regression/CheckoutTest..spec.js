import { beforeEach } from 'node:test';
import { test, expect } from '../../fixtures/Page.fixture.js';

test.beforeEach('Open start URL', async ({ login ,logindata}) => {
   login.goto();
  login.login(logindata.username, logindata.pass);
});


test('checkout with empty cart', async ({ checkout }) => {
    await checkout.checkoutEmpty();
});