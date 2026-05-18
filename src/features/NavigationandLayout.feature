Feature:Navigation and Layout

    Background:Navigation renders with all expected items
        Given I open the mb homepage

    Scenario: Navigation renders with all expected items
        Then all top navigation items below should be visible
            | Explore | Features | OTC Desk | Company | Support | $MBG |

    Scenario Outline: Scenario Outline nameutline: Navigation items redirect correctly
        When I click "<navItem>"
        Then I should be redirected correctly to "<url>" with "<type>"
        Examples:
            | navItem  | url                      | type    |
            | Explore  | /explore                 | sameTab |
            | Features | /features                | sameTab |
            | OTC Desk | /otc-desk                | sameTab |
            | Company  | /company                 | sameTab |
            | Support  | /support                 | sameTab |
            | $MBG     | token.multibankgroup.com | newTab  |


  Scenario: Navigation works on desktop viewport
    When I set viewport to desktop size
    Then all top navigation items below should be visible
            | Explore | Features | OTC Desk | Company | Support | $MBG |
