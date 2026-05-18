import { Given, When, Then } from '@cucumber/cucumber';
import { HomePage } from '../pages/HomePage';
import { CustomWorld } from '../utils/world';

let homePage: HomePage;

Then('the marketing banner should be visible in the hero section', async function (this: CustomWorld) {
     homePage = new HomePage(this.page);
    await homePage.verifyHeroBannerVisible();
});

Then('the banner should contain a call-to-action button', async function () {
    await homePage.verifyBannerHasCTA();
});

Then('I click the Download the app button and verify it opens a new tab with app store URL',async function(){
 await homePage.verifyDownloadAppRedirect();
});

Then('all top navigation links should return a successful response', async function (this: CustomWorld) {
  homePage = new HomePage(this.page);
  await homePage.verifyTopNavigationLinksSuccessful();
});

Then('no top navigation link should return a 404 or 500 status code', async function () {
  await homePage.verifyNoServerOrNotFoundErrors();
});

When('I set viewport to mobile size', async function (this: CustomWorld) {
  homePage = new HomePage(this.page);
  await homePage.setMobileViewport();
});

Then('the mobile menu icon should be visible', async function () {
  await homePage.verifyMobileMenuIconVisible();
});

When('I open the mobile menu', async function () {
  await homePage.openMobileMenu();
});

Then('the mobile navigation links should be visible', async function () {
  await homePage.verifyMobileNavLinksVisible();
});