const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
    constructor(page) {
        super(page);
        this.itemName = '.inventory_item_name';
        this.addBtn = 'button:has-text("Add to cart")';
        this.cartLink = '.shopping_cart_link';
    }

    async addFirstItemToCart() {
        const name = await this.page.locator(this.itemName).first().innerText();
        await this.page.locator(this.addBtn).first().click();
        return name;
    }

    async openCart() {
        await this.page.click(this.cartLink);
    }
}

module.exports = { InventoryPage };
