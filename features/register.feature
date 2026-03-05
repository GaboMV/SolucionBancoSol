Feature: User Registration Functionality

  Scenario Outline: As a new user, I can register an account
    Given I am on the login page
    When I navigate to the register screen
    And I register with "<email>" and "<password>"
    Then I should see a success or home screen

    Examples:
      | email           | password     |
      | new@example.com | NewPass123!  |
