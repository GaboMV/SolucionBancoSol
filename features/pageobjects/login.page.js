const Page = require('./page');

/**
 * sub page containing specific selectors and methods for a specific page
 */
class LoginPage extends Page {
    /**
     * define selectors using getter methods
     */
    get inputUsername() {
        // Se sugiere el uso de UiAutomator/accessibility id dependiendo de la inspección.
        // Ejemplos comunes: ~email, //*[@resource-id="...email"], etc.
        return $('//android.widget.EditText[@resource-id="email" or contains(@text, "Email") or contains(@text, "email")]');
    }

    get inputPassword() {
        return $('//android.widget.EditText[@resource-id="password" or contains(@text, "Password") or contains(@text, "password")]');
    }

    get btnSubmit() {
        return $('//android.widget.Button[@content-desc="Login" or @text="Login" or contains(@text, "LOGIN") or contains(@text, "SIGN IN")]');
    }

    get lnkRegister() {
        return $('//android.widget.TextView[@content-desc="Register" or @text="Register" or contains(@text, "Create Account") or contains(@text, "REGISTER")]');
    }

    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to login using username and password
     */
    async login(username, password) {
        await this.sendKeys(await this.inputUsername, username);
        await this.sendKeys(await this.inputPassword, password);
        await this.clickElement(await this.btnSubmit);
    }

    async goToRegister() {
        await this.clickElement(await this.lnkRegister);
    }
}

module.exports = new LoginPage();
