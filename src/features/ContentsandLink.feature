Feature:Spot Market Trading Functionality
    Background:
        Given I open the mb homepage
    @smoke
    Scenario: Marketing banners render in the expected page region
        Then the marketing banner should be visible in the hero section
        And the banner should contain a call-to-action button
        And I click the Download the app button and verify it opens a new tab with app store URL

    Scenario: Top navigation links should not be broken
        Then all top navigation links should return a successful response
        And no top navigation link should return a 404 or 500 status code

    Scenario: Navigation layout works at mobile breakpoint
        When I set viewport to mobile size
        And the mobile menu icon should be visible
        When I open the mobile menu
        Then the mobile navigation links should be visible
