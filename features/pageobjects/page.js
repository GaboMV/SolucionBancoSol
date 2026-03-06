module.exports = class Page {
    async clickElement(element) {
        await element.waitForDisplayed();
        await element.click();
    }

    async sendKeys(element, text) {
        await element.waitForDisplayed();
        await element.clearValue();
        await element.setValue(text);
    }
}
