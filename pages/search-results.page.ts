import BasePage from './base.page';

class SearchResultsPage extends BasePage {
    private selectors = {
        firstProductLink: 'a.poly-component__title',
        conditionFilterNew: 'a.ui-search-link[title*="Nuevo"]',
        appliedFilterTag: '.andes-tag__label*=Nuevo',
        resultsContainer: 'ol.ui-search-layout'
    };

    get firstProductLink() {
        return $(this.selectors.firstProductLink);
    }

    get conditionFilterNew() {
        return $(this.selectors.conditionFilterNew);
    }

    get appliedFilterTag() {
        return $(this.selectors.appliedFilterTag);
    }

    get resultsContainer() {
        return $(this.selectors.resultsContainer);
    }
}

export default new SearchResultsPage();