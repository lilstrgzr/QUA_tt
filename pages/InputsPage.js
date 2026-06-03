class InputsPage {
    constructor(page) {
        this.page = page;

        this.input = page.locator('input');
        this.output = page.locator('#output');
        this.clearButton = page.locator('button', { hasText: 'Clear' });
    }

    async open() {
        await this.page.goto('https://practice.expandtesting.com/inputs');
    }

    async fill(value) {
        await this.input.fill(value);
    }

    async getInputValue() {
        return await this.input.inputValue();
    }

    async getOutput() {
        return await this.output.textContent();
    }

    async clear() {
        await this.input.fill('');
    }
}

module.exports = InputsPage;