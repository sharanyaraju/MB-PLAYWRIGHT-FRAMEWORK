import { Given, When, Then } from '@cucumber/cucumber';
import { ExplorePage } from '../pages/ExplorePage';
import { CustomWorld } from '../utils/world';
import { HomePage } from '../pages/HomePage';

let explorePage: ExplorePage;
let homePage: HomePage;

Given('I am in Explore Page', async function (this: CustomWorld) {
    homePage = new HomePage(this.page);
    explorePage = new ExplorePage(this.page);
    await homePage.clickTopNavItem('Explore')
});
Then('I should see the section heading {string}', async function (item) {
    await explorePage.verifyItemVisible(item)
});

Then('I should see the subheading containing {string}', async function (item) {
    await explorePage.verifyspotdes(item)
});

Then('I should see the panel titled {string}', async function (item) {
    await explorePage.verifyItemVisible(item)
});
Then('I should see the {string} widget', async function (item) {
    await explorePage.verifyItemVisible(item)
});
Then('the sentiment widget should display a numeric score', async function () {
    await explorePage.verifynumericscore();

});
Then('the sentiment widget should display a sentiment label', async function () {
    await explorePage.verifysentiment();

});

Then('the trading pair table should display at least {int} rows', async function (count) {
        await explorePage.verifyMinRows(count);
         });
Then('each row should be non-empty', async function () {
    await explorePage.verifyRowsNotEmpty();
    
});
Then('every visible trading pair row should contain:', async function (dataTable) {
    const fields = dataTable.raw().flat();
    await explorePage.verifyFieldsFromTable(fields);
});



Then('I should see the following category tabs:', async function (dataTable) {
    const fields = dataTable.rows().flat();
       for (const item of fields) {
     await explorePage.buttonvisibility(item);
  }
});


When('I click the {string} tab', async function (tab) {
   await explorePage.clickonTab(tab);
});
Then('the {string} tab should become active', async function (tab) {
   await explorePage.verifyTabSelected(tab);
});


