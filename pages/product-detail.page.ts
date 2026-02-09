import BasePage from './base.page';

class ProductDetailPage extends BasePage {
    private selectors = {
        productTitle: 'h1.ui-pdp-title',
        productPrice: '.andes-money-amount.ui-pdp-price__part',
        buyButton: 'button.ui-pdp-action--primary'
    };

    get productTitle() {
        return $(this.selectors.productTitle);
    }

    get productPrice() {
        return $(this.selectors.productPrice);
    }

    get buyButton() {
        return $(this.selectors.buyButton);
    }
}

export default new ProductDetailPage();