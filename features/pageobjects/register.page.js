const Page = require('./page');

class RegisterPage extends Page {
    get inputName() {
        return $$('//android.widget.EditText')[0];
    }

    get inputAddress() {
        return $$('//android.widget.EditText')[1];
    }

    get inputEmail() {
        return $$('//android.widget.EditText')[2];
    }

    get inputMobile() {
        return $$('//android.widget.EditText')[3];
    }

    get inputPassword() {
        return $$('//android.widget.EditText')[4];
    }

    get inputConfirmPassword() {
        return $$('//android.widget.EditText')[5];
    }

    get btnRegister() {
        return $('//android.widget.Button');
    }

    async register(name, address, email, mobile, password) {
        await this.sendKeys(await this.inputName, name);
        await this.sendKeys(await this.inputAddress, address);
        await this.sendKeys(await this.inputEmail, email);
        await this.sendKeys(await this.inputMobile, mobile);
        await this.sendKeys(await this.inputPassword, password);
        await this.sendKeys(await this.inputConfirmPassword, password);

        await this.clickElement(await this.btnRegister);
    }
}

module.exports = new RegisterPage();
