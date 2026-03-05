/**
 * main page object containing all methods, selectors and functionality
 * that is shared across all page objects
 */
module.exports = class Page {
    /**
     * Helper to wait and click an element
     */
    async clickElement(element) {
        await element.waitForDisplayed();
        await element.click();
    }

    /**
     * Helper to wait, clear and send keys to an element
     */
    async sendKeys(element, text) {
        await element.waitForDisplayed();
        await element.clearValue();
        await element.setValue(text);
    }
}
