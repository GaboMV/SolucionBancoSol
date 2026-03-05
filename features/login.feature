Feature: User Login Functionality

  Scenario Outline: As a user, I can log into the application
    Given I am on the login page
    When I login with "<email>" and "<password>"
    Then I should see a welcome home screen

    Examples:
      | email            | password       |
      | test@example.com | SuperSecret123 |
