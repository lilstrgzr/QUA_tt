class KeyPressPage {
    constructor(page) {
        this.page = page;

        this.input = page.locator('#target');
        this.result = page.locator('#result');
    }

    async open() {
        await this.page.goto('https://practice.expandtesting.com/key-presses');
    }

    async pressKey(key) {
        await this.page.keyboard.press(key);
    }
}

module.exports = KeyPressPage;