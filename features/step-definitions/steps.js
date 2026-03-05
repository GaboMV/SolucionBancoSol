const { Given, When, Then } = require('@wdio/cucumber-framework');

const LoginPage = require('../pageobjects/login.page');
const RegisterPage = require('../pageobjects/register.page');
const HomePage = require('../pageobjects/home.page');

Given(/^I am on the login page$/, async () => {
    // Para una aplicación móvil, al iniciar la sesión Appium típicamente abre la app 
    // en la actividad principal, que suele ser la de Login.
    // Solo verificamos que estamos allí (Aserción 1)
    const isLoginDisplayed = await LoginPage.inputUsername.waitForDisplayed({ timeout: 10000 });
    expect(isLoginDisplayed).toBeTruthy();
});

When(/^I login with "(.*)" and "(.*)"$/, async (username, password) => {
    await LoginPage.login(username, password);
});

When(/^I navigate to the register screen$/, async () => {
    await LoginPage.goToRegister();
    // Verificamos que avanzamos al form de registro
    const isRegDisplayed = await RegisterPage.inputUsername.waitForDisplayed({ timeout: 5000 });
    expect(isRegDisplayed).toBeTruthy();
});

When(/^I register with "(.*)" and "(.*)"$/, async (username, password) => {
    await RegisterPage.register(username, password);
});

Then(/^I should see a welcome home screen$/, async () => {
    // Aserción 2 (Verificar login/registro exitoso)
    // El 'toHaveTextContaining', 'isDisplayed' son aserciones built-in de WebdriverIO/Expect
    await expect(HomePage.welcomeMessage).toBeExisting();
    await expect(HomePage.welcomeMessage).toBeDisplayed();
});

Then(/^I should see a success or home screen$/, async () => {
    // Puede reutilizar o crear uno diferente para Register
    await expect(HomePage.welcomeMessage).toBeExisting();
});
