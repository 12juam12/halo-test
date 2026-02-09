Feature: Search results filters

  @filter
  Scenario: Apply condition filter on search results
    Given I am on the Mercado Libre homepage
    When I search for a product
    And I apply "Nuevo" condition filter
    Then URL should be updated with filter parameter
    And Filter tag should be displayed
    And Results should be reloaded
