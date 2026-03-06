const { Given, When, Then } = require('@wdio/cucumber-framework');

const LoginPage = require('../pageobjects/login.page');
const RegisterPage = require('../pageobjects/register.page');
const HomePage = require('../pageobjects/home.page');

Given(/^I am on the login page$/, async () => {
    const isLoginDisplayed = await LoginPage.inputUsername.waitForDisplayed({ timeout: 10000 });
    expect(isLoginDisplayed).toBeTruthy();
});

When(/^I login with "(.*)" and "(.*)"$/, async (username, password) => {
    await LoginPage.login(username, password);
});

When(/^I navigate to the register screen$/, async () => {
    await LoginPage.goToRegister();
    const isRegDisplayed = await RegisterPage.inputName.waitForDisplayed({ timeout: 5000 });
    expect(isRegDisplayed).toBeTruthy();
});

When(/^I register with "(.*)", "(.*)", "(.*)", "(.*)", "(.*)"$/, async (name, address, email, mobile, password) => {
    await RegisterPage.register(name, address, email, mobile, password);
});

Then(/^I should see a welcome home screen$/, async () => {
    await expect(HomePage.welcomeMessage).toBeExisting();
    await expect(HomePage.welcomeMessage).toBeDisplayed();
});

Then(/^I should see a success or home screen$/, async () => {
    await expect(HomePage.welcomeMessage).toBeExisting();
});
