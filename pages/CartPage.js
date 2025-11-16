const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.cartItemName = '.inventory_item_name';
        this.menuBtn = '#react-burger-menu-btn';
        this.logoutLink = '#logout_sidebar_link';
    }

    async getCartItemName() {
        return await this.page.locator(this.cartItemName).innerText();
    }

    async logout() {
        await this.page.click(this.menuBtn);
        await this.page.click(this.logoutLink);
    }
}

module.exports = { CartPage };
