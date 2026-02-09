import { When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import HomePage from '../pages/home.page';
import SearchResultsPage from '../pages/search-results.page';
import ProductDetailPage from '../pages/product-detail.page';
import testData from '../data/testData.json';

When('I search for a product', async () => {
  await HomePage.waitForDisplayed(HomePage.searchInput);
  await HomePage.setText(HomePage.searchInput, testData.searchTerms.complete);
  await HomePage.click(HomePage.searchButton);
  await SearchResultsPage.waitForDisplayed(SearchResultsPage.resultsContainer);
});

When('I click on first product from results', async function () {
  await SearchResultsPage.waitForClickable(SearchResultsPage.firstProductLink);
  const productTitle = await SearchResultsPage.getText(SearchResultsPage.firstProductLink);
  this.productTitle = productTitle;
  await SearchResultsPage.click(SearchResultsPage.firstProductLink);
});

Then('I should see product detail page', async () => {
  await ProductDetailPage.waitForDisplayed(ProductDetailPage.productTitle);
  const isDisplayed = await ProductDetailPage.isDisplayed(ProductDetailPage.productTitle);
  expect(isDisplayed).toBe(true);
});

Then('Product title should be displayed', async () => {
  const isTitleDisplayed = await ProductDetailPage.isDisplayed(ProductDetailPage.productTitle);
  expect(isTitleDisplayed).toBe(true);
  const title = await ProductDetailPage.getText(ProductDetailPage.productTitle);
  expect(title.length).toBeGreaterThan(0);
});

Then('Product price should be displayed', async () => {
  const isPriceDisplayed = await ProductDetailPage.isDisplayed(ProductDetailPage.productPrice);
  expect(isPriceDisplayed).toBe(true);
  const price = await ProductDetailPage.getText(ProductDetailPage.productPrice);
  expect(price).toContain('$');
});

Then('Buy button should be displayed', async () => {
  const isBuyButtonDisplayed = await ProductDetailPage.isDisplayed(ProductDetailPage.buyButton);
  expect(isBuyButtonDisplayed).toBe(true);
});
