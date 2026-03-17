const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { loginUsers, errorMessages } = require('../testdata/loginData');

let loginPage;

Given('user navigates to login page', async function() {
  loginPage = new LoginPage(this.page);
  await loginPage.navigateTo('http://localhost:3000/login');
});

When('user enters valid username and password', async function() {
  await loginPage.login(loginUsers.validUser.username, loginUsers.validUser.password);
});

When('user enters invalid email {string}', async function(email) {
  await loginPage.username.fill(email);
});

When('user enters password {string}', async function(password) {
  await loginPage.password.fill(password);
});

When('user enters valid username {string}', async function(username) {
  await loginPage.username.fill(username);
});

When('user enters wrong password {string}', async function(password) {
  await loginPage.password.fill(password);
});

When('user clicks login button', async function() {
  await loginPage.loginButton.click();
  await this.page.waitForLoadState('networkidle');
});

When('user checks the remember me checkbox', async function() {
  await loginPage.checkRememberMe();
});

Then('user should see dashboard', async function() {
  await expect(loginPage.dashboard).toBeVisible();
});

Then('user should see a welcome message', async function() {
  const isVisible = await loginPage.isWelcomeMessageVisible();
  expect(isVisible).toBe(true);
});

Then('user should see an error message {string}', async function(expectedMessage) {
  const errorText = await loginPage.getErrorMessage();
  expect(errorText).toContain(expectedMessage);
});

Then('user credentials should be saved', async function() {
  const username = await loginPage.username.inputValue();
  expect(username).toBeTruthy();
});