class CheckboxPage {
    constructor(page) {
        this.page = page;

        this.checkbox1 = page.locator('input[type="checkbox"]').nth(0);
        this.checkbox2 = page.locator('input[type="checkbox"]').nth(1);
    }

    async open() {
        await this.page.goto('https://practice.expandtesting.com/checkboxes');
    }

    async toggleFirst() {
        await this.checkbox1.click();
    }

    async toggleSecond() {
        await this.checkbox2.click();
    }
}

module.exports = CheckboxPage;