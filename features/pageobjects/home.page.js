const Page = require('./page');

class HomePage extends Page {
    get welcomeMessage() {
        // Selector genérico para mensaje de bienvenida o elemento principal en el Home
        return $('//android.widget.TextView[contains(@text, "Welcome") or contains(@text, "Home") or contains(@text, "Success")]');
    }
}

module.exports = new HomePage();
