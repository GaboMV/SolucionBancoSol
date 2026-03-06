const Page = require('./page');

class HomePage extends Page {
    get welcomeMessage() {
        return $('//android.widget.TextView[contains(@text, "Hello") or contains(@text, "hello") or contains(@text, "World")]');
    }
}

module.exports = new HomePage();
