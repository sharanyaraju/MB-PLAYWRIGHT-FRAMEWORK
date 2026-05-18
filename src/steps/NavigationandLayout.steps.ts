import { Given, When, Then } from '@cucumber/cucumber';
import { HomePage } from '../pages/HomePage';
import { CustomWorld } from '../utils/world';

let homePage: HomePage;

Given('I open the mb homepage', async function (this: CustomWorld) {
  homePage = new HomePage(this.page);
  await homePage.navigate();
});

Then('all top navigation items below should be visible', async function (dataTable) {
  const items = dataTable.raw().flat();
  for (const item of items) {
    await homePage.verifyTopNavItemVisible(item);
  }
});
When('I click {string}', async function (navLink) {
  await homePage.clickTopNavItem(navLink);
});

Then('I should be redirected correctly to {string} with {string}', async function (url, type) {
  await homePage.verifyNavLink(url, type)
});


When('I set viewport to desktop size', async function () {
  await homePage.setDesktopViewPort();
});

