Feature: User Registration Functionality

  Scenario Outline: As a new user, I can register an account
    Given I am on the login page
    When I navigate to the register screen
    And I register with "<name>", "<address>", "<email>", "<mobile>", "<password>"
    Then I should see a success or home screen

    Examples:
      | name  | address | email           | mobile     | password |
      | Autor | Calle 1 | new@example.com | 1234567890 | Pass12!  |
