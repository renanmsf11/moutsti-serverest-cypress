Feature: Login feature e2e scenarios for "Serverest" web application

  Background: User access "Serverest" login page
    Given the user navigate to "Serverest" login page

  @focus
  Scenario: 01 - Validate that user is able to navigate to "Login" page for "Serverest" web application.
    Then the user must be redirected to "Serverest" login page

  @focus
  Scenario: 02 - Validate that user is able to navigate to "Register" page through "Login" page
    When the user click "Register" button at "Login" page
    Then the user must be redirected to "Register" page

  @focus
  Scenario: 03 - Validate that user is able to login with recently created "Standard" user credentials
    When the user type valid "Standard" user "Email" at "Login" page
    And the user type valid "Standard" user "Password" at "Login" page
    When the user click "Login" button at "Login" page
    Then the user must be redirected to the "Home" page logged in as "Standard" user

  @focus
  Scenario: 04 - Validate that user is able to login with recently created "Admin" user credentials
    When the user type valid "Admin" user "Email" at "Login" page
    And the user type valid "Admin" user "Password" at "Login" page
    When the user click "Login" button at "Login" page
    Then the user must be redirected to the "Home" page logged in as "Admin" user
