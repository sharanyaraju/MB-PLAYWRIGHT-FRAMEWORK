import { Page, BrowserContext } from '@playwright/test';
export class BasePage {
 protected readonly page: Page;
  protected readonly context: BrowserContext;
 

   constructor(page:Page) {
    this.page = page;
    this.context = page.context();
  }

  async navigate(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getTitle() {
    return await this.page.title();
  }

  async waitForVisible(selector:string, timeout = 10000) {
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  async isVisible(selector:string) {
    try {
      return await this.page.isVisible(selector);
    } catch {
      return false;
    }
  }

  async getText(selector:string) {
    return (await this.page.textContent(selector) || '').trim();
  }

  async getAllTexts(selector:string) {
    return await this.page.$$eval(selector, els =>
      els.map(el => el.textContent?.trim() || '')
    );
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async getPageResponseStatus(url:string) {
    const response = await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    return response ? response.status() : null;
  }
}

