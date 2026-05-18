Feature:Spot Market Trading Functionality
    Background:
        Given I open the mb homepage
        And I am in Explore Page

    Scenario: Spot market section rendering visibility
        Then I should see the section heading "Spot market"
        And I should see the subheading containing "cryptocurrency spot market"
        And I should see the panel titled "Today's top crypto prices"
        And I should see the "Market sentiment" widget
        And the sentiment widget should display a numeric score
        And the sentiment widget should display a sentiment label

    Scenario: Trading pair table loads with multiple rows
        Then the trading pair table should display at least 5 rows
        And each row should be non-empty

    Scenario: Each trading pair row contains all required data fields
        Then every visible trading pair row should contain:
            | displayName |
            | price       |
            | change      |
            | week-chart  |

    Scenario: All three category tabs are visible
        Then I should see the following category tabs:
            | Hot     |
            | Gainers |
            | Losers  |


    Scenario: Selecting Gainers tab filters the trading pairs
        When I click the "Gainers" tab
        Then the "Gainers" tab should become active
        And the trading pair table should display at least 1 rows


    Scenario: Selecting Losers tab filters the trading pairs
        When I click the "Losers" tab
        Then the "Losers" tab should become active
        And the trading pair table should display at least 1 rows