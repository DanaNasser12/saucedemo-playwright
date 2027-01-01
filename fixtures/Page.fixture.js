import { test as base } from '@playwright/test';
const { CheckoutPage } = require('../actions/pages/CheckoutPage.js');
const { LoginPage } = require('../actions/pages/LoginPage.js');


const fs = require("fs");
const path = require('path');

const lDatapath = path.join(__dirname, '../data/LoginData.json');

export const test = base.extend({
    logindata: async ({ }, use) => {
        const logindata = JSON.parse(fs.readFileSync(lDatapath, 'utf8'));
        await use(logindata);
    },
    checkout: async ({ page }, use) => {
        const checkout = new CheckoutPage(page);
        await use(checkout);
    },
    login: async ({ page }, use) => {
        const login = new LoginPage(page);
        await use(login);
    }
});