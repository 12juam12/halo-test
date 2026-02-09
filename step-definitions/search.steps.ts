import { When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import HomePage from '../pages/home.page';
import SearchResultsPage from '../pages/search-results.page';
import testData from '../data/testData.json';

When('I type partial product name in search box', async function () {
  await HomePage.waitForDisplayed(HomePage.searchInput);
  await HomePage.setText(HomePage.searchInput, testData.searchTerms.partial);
  this.searchTerm = testData.searchTerms.partial;
});

Then('I should see search suggestions', async () => {
  await HomePage.waitForDisplayed(HomePage.suggestionsDropdown);
  const isDisplayed = await HomePage.isDisplayed(HomePage.suggestionsDropdown);
  expect(isDisplayed).toBe(true);
});

When('I click on first suggestion', async () => {
  await HomePage.waitForClickable(HomePage.firstSuggestion);
  await HomePage.click(HomePage.firstSuggestion);
});

Then('I should see search results page', async () => {
  await SearchResultsPage.waitForDisplayed(SearchResultsPage.resultsContainer);
  const isDisplayed = await SearchResultsPage.isDisplayed(SearchResultsPage.resultsContainer);
  expect(isDisplayed).toBe(true);
});

Then('URL should contain the search term', async function () {
  const currentUrl = await SearchResultsPage.getCurrentUrl();
  expect(currentUrl.toLowerCase()).toContain(this.searchTerm.toLowerCase());
});
