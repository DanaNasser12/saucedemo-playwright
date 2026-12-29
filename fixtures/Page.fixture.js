import { test as base } from '@playwright/test';
const { CheckoutPage } = require('../actions/pages/CheckoutPage.js');
import CheckoutData from '../data/CheckoutData.json';

const fs = require("fs");
const path = require('path');

const cDatapath = path.join(__dirname, '../data/CheckoutData.json');

export const test = base.extend({
    checkoutdata: async ({ }, use) => {
        const checkoutdata = JSON.parse(fs.readFileSync(cDatapath, 'utf8'));
        await use(checkoutdata);
    },
    checkout: async ({ page }, use) => {
        const checkout = new CheckoutPage(page);
        await use(checkout);
    }
});