import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import LoginPage from '../pages/login.page';
import { generateToken } from '../utils/totp.helper';

Given('I am on the Mercado Libre homepage', async () => {
  await LoginPage.navigateTo(process.env.BASE_URL as string);
});

Given('I am logged in', async () => {
  await LoginPage.navigateTo(process.env.BASE_URL as string);
  await LoginPage.click(LoginPage.loginLink);
  await LoginPage.waitForDisplayed(LoginPage.emailInput);
  await LoginPage.setText(LoginPage.emailInput, process.env.LOGIN_EMAIL as string);
  await LoginPage.click(LoginPage.continueButton);
  await LoginPage.waitForDisplayed(LoginPage.googleAuthButton, 20000);
  await LoginPage.click(LoginPage.googleAuthButton);
  await LoginPage.waitForDisplayed(LoginPage.totpFirstInput);
  const token = generateToken(process.env.TOTP_SECRET as string);
  await LoginPage.setText(LoginPage.totpFirstInput, token);
  await LoginPage.click(LoginPage.confirmCodeButton);
  await LoginPage.waitForDisplayed(LoginPage.userMenu);
});

When('I click on the login button', async () => {
  await LoginPage.click(LoginPage.loginLink);
});

When('I enter my email address', async () => {
  await LoginPage.waitForDisplayed(LoginPage.emailInput);
  await LoginPage.setText(LoginPage.emailInput, process.env.LOGIN_EMAIL as string);
});

When('I click continue to password', async () => {
  await LoginPage.click(LoginPage.continueButton);
});

When('I select Google Authenticator 2FA option', async () => {
  await LoginPage.waitForDisplayed(LoginPage.googleAuthButton, 20000);
  await LoginPage.click(LoginPage.googleAuthButton);
});

When('I generate and enter the TOTP code', async () => {
  await LoginPage.waitForDisplayed(LoginPage.totpFirstInput);
  const token = generateToken(process.env.TOTP_SECRET as string);
  await LoginPage.setText(LoginPage.totpFirstInput, token);
});

When('I click confirm code', async () => {
  await LoginPage.click(LoginPage.confirmCodeButton);
});

Then('I should be redirected to the homepage', async () => {
  await LoginPage.waitForDisplayed(LoginPage.userMenu);
  const currentUrl = await LoginPage.getCurrentUrl();
  expect(currentUrl).toContain(process.env.BASE_URL as string);
});

Then('I should see my user menu', async () => {
  const isDisplayed = await LoginPage.isDisplayed(LoginPage.userMenu);
  expect(isDisplayed).toBe(true);
  const username = await LoginPage.getText(LoginPage.username);
  expect(username.length).toBeGreaterThan(0);
});
