import { When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import SearchResultsPage from '../pages/search-results.page';

When('I apply {string} condition filter', async (condition: string) => {
  await SearchResultsPage.waitForClickable(SearchResultsPage.conditionFilterNew);
  await SearchResultsPage.click(SearchResultsPage.conditionFilterNew);
});

Then('URL should be updated with filter parameter', async () => {
  await SearchResultsPage.waitForDisplayed(SearchResultsPage.appliedFilterTag);
  const currentUrl = await SearchResultsPage.getCurrentUrl();
  expect(currentUrl.toLowerCase()).toContain('nuevo');
});

Then('Filter tag should be displayed', async () => {
  const isDisplayed = await SearchResultsPage.isDisplayed(SearchResultsPage.appliedFilterTag);
  expect(isDisplayed).toBe(true);
  const tagText = await SearchResultsPage.getText(SearchResultsPage.appliedFilterTag);
  expect(tagText.toLowerCase()).toContain('nuevo');
});

Then('Results should be reloaded', async () => {
  await SearchResultsPage.waitForDisplayed(SearchResultsPage.resultsContainer);
  const isDisplayed = await SearchResultsPage.isDisplayed(SearchResultsPage.resultsContainer);
  expect(isDisplayed).toBe(true);
});
