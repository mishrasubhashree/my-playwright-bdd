Feature: User Login
  As a user
  I want to log in to the application
  So that I can access my account

  Background:
    Given user navigates to login page

  Scenario: Successful login with valid credentials
    When user enters valid username and password
    And user clicks login button
    Then user should see dashboard
    And user should see a welcome message

  Scenario: Login fails with invalid email
    When user enters invalid email "invalidemail"
    And user enters password "ValidPassword123"
    And user clicks login button
    Then user should see an error message "Invalid email format"

  Scenario: Login fails with empty credentials
    When user clicks login button
    Then user should see an error message "Email and password are required"

  Scenario: Login fails with incorrect password
    When user enters valid username "testuser@example.com"
    And user enters wrong password "WrongPassword123"
    And user clicks login button
    Then user should see an error message "Invalid credentials"

  Scenario: Remember me functionality
    When user enters valid username and password
    And user checks the remember me checkbox
    And user clicks login button
    Then user should see dashboard
    And user credentials should be saved