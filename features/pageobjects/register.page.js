const Page = require('./page');

class RegisterPage extends Page {

    get inputUsername() {
        return $('//android.widget.EditText[@resource-id="email" or contains(@text, "Email") or contains(@text, "email")]');
    }

    get inputPassword() {
        return $('//android.widget.EditText[@resource-id="password" or contains(@text, "Password") or contains(@text, "password")]');
    }

    get inputConfirmPassword() {
        // Algunos forms de registro tienen confirmar password
        return $('//android.widget.EditText[contains(@text, "Confirm") or contains(@text, "confirm")]');
    }

    get btnRegister() {
        return $('//android.widget.Button[@content-desc="Register" or @text="Register" or contains(@text, "REGISTER") or contains(@text, "SIGN UP")]');
    }

    async register(username, password) {
        await this.sendKeys(await this.inputUsername, username);
        await this.sendKeys(await this.inputPassword, password);

        // Si existe el campo confirmar password (intenta ubicarlo, este condicional evita fallos abruptos)
        const confirmPw = await this.inputConfirmPassword;
        if (await confirmPw.isExisting()) {
            await this.sendKeys(confirmPw, password);
        }

        await this.clickElement(await this.btnRegister);
    }
}

module.exports = new RegisterPage();
