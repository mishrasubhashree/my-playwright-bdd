import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { loginUsers, errorMessages } from '../testdata/loginData';

test.describe('Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateTo();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await loginPage.login(loginUsers.validUser.username, loginUsers.validUser.password);
    await expect(loginPage.dashboard).toBeVisible();
    await expect(loginPage.welcomeMessage).toBeVisible();
  });

  test('should show error with invalid email', async () => {
    await loginPage.username.fill('invalidemail');
    await loginPage.password.fill(loginUsers.validUser.password);
    await loginPage.loginButton.click();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(errorMessages.invalidEmail);
  });

  test('should show error with empty credentials', async () => {
    await loginPage.loginButton.click();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(errorMessages.requiredFields);
  });

  test('should show error with incorrect password', async () => {
    await loginPage.login(loginUsers.validUser.username, loginUsers.invalidUser.password);
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(errorMessages.invalidCredentials);
  });

  test('should save credentials with remember me', async () => {
    await loginPage.checkRememberMe();
    await loginPage.login(loginUsers.validUser.username, loginUsers.validUser.password);
    await expect(loginPage.dashboard).toBeVisible();
    const savedUsername = await loginPage.username.inputValue();
    expect(savedUsername).toBeTruthy();
  });
});