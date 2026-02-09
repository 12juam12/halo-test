Feature: Product search functionality

  @search
  Scenario: Search product with autosuggestions
    Given I am on the Mercado Libre homepage
    When I type partial product name in search box
    Then I should see search suggestions
    When I click on first suggestion
    Then I should see search results page
    And URL should contain the search term
