Feature: Product detail page

  @detail
  Scenario: View product detail from search results
    Given I am on the Mercado Libre homepage
    When I search for a product
    And I click on first product from results
    Then I should see product detail page
    And Product title should be displayed
    And Product price should be displayed
    And Buy button should be displayed
