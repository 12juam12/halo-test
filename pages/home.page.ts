import BasePage from './base.page';

class HomePage extends BasePage {
    private selectors = {
        searchInput: '#cb1-edit',
        searchButton: 'button.nav-search-btn',
        suggestionsDropdown: '.sb-suggestions',
        firstSuggestion: 'li.sb-suggestions__item:first-of-type'
    };

    get searchInput() {
        return $(this.selectors.searchInput);
    }

    get searchButton() {
        return $(this.selectors.searchButton);
    }

    get suggestionsDropdown() {
        return $(this.selectors.suggestionsDropdown);
    }

    get firstSuggestion() {
        return $(this.selectors.firstSuggestion);
    }
}

export default new HomePage();
