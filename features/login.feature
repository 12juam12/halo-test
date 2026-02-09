Feature: User Login with Two-Factor Authentication
  As a user
  I want to log in to Mercado Libre using 2FA with TOTP
  So that I can access my account securely

  @login
  Scenario: Successful login with valid credentials and TOTP 2FA
    Given I am on the Mercado Libre homepage
    When I click on the login button
    And I enter my email address
    And I click continue to password
    And I select Google Authenticator 2FA option
    And I generate and enter the TOTP code
    And I click confirm code
    Then I should be redirected to the homepage
    And I should see my user menu
