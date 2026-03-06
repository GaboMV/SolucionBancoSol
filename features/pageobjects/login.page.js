const Page = require('./page');

class LoginPage extends Page {
    get inputUsername() {
        return $$('//android.widget.EditText')[0];
    }

    get inputPassword() {
        return $$('//android.widget.EditText')[1];
    }

    get btnSubmit() {
        return $('//android.widget.Button');
    }

    get lnkRegister() {
        return $('//android.widget.TextView[contains(@text, "egister") or contains(@text, "egistrar") or contains(@text, "ccount") or contains(@text, "crear")]');
    }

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
