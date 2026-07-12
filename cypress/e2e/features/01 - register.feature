Feature: Login feature e2e scenarios for "Serverest" web application

  Background: User is able to navigate to "Register" page
    Given the user navigate to "Serverest" login page
    When the user click "Register" button at "Login" page
    Then the user must be redirected to "Register" page

  @focus
  Scenario: 01 - Validate that user is able to register new "Standard" user.
    Given the user is at "Register" page
    When the user fill "Name" field at "Register" page
    And the user fill "Email" field for "Standard" user at "Register" page
    And the user fill "Password" field at "Register" page
    When the user click "Register" button at "Register" page
    Then the user must be able to visualize feedback toast message "Registered with success"
    And the user must be redirected to the "Home" page logged in as "Standard" user

  @focus
  Scenario: 02 - Validate that user is able to register new "Admin" user.

   Given the user is at "Register" page
    When the user fill "Name" field at "Register" page
    And the user fill "Email" field for "Admin" user at "Register" page
    And the user fill "Password" field at "Register" page
    And the user click "Register as Admin" checkbox at "Register" page
    When the user click "Register" button at "Register" page
    Then the user must be able to visualize feedback toast message "Registered with success"
    And the user must be redirected to the "Home" page logged in as "Admin" user
