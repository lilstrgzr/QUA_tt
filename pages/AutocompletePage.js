class AutocompletePage {
    constructor(page) {
        this.page = page;

        this.input = page.locator('#country');
    }

    async open() {
        await this.page.goto('https://practice.expandtesting.com/autocomplete');
    }

    async type(text) {
        await this.input.fill(text);
    }

    async selectByKeyboard() {
        // ждём появления UI (не DOM селекторы)
        await this.page.waitForTimeout(500);

        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
    }
}

module.exports = AutocompletePage;