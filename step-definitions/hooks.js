const { Before, After } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

let browser;

Before(async function() {
  browser = await chromium.launch({ headless: process.env.HEADED ? false : true });
  const context = await browser.newContext();
  const page = await context.newPage();
  this.page = page;
  this.context = context;
  this.browser = browser;
});

After(async function() {
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
});