class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#loginBtn');
    this.rememberMeCheckbox = page.locator('#rememberMe');
    this.errorMessage = page.locator('.error-message');
    this.welcomeMessage = page.locator('.welcome-message');
    this.dashboard = page.locator('[data-testid="dashboard"]');
  }

  async navigateTo(url = 'http://localhost:3000/login') {
    await this.page.goto(url);
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async checkRememberMe() {
    await this.rememberMeCheckbox.check();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isWelcomeMessageVisible() {
    return await this.welcomeMessage.isVisible();
  }
}

module.exports = { LoginPage };