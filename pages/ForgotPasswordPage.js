class ForgotPasswordPage {
    constructor(page) {
        this.page = page;

        this.emailInput = page.locator('#email');
        this.submitButton = page.locator('button[type="submit"]');
        this.message = page.locator('#confirmation-alert');
    }

    async open() {
        await this.page.goto('https://practice.expandtesting.com/forgot-password');
    }

    async submitEmail(email) {
        await this.emailInput.fill(email);
        await this.submitButton.click();
    }
}

module.exports = ForgotPasswordPage;