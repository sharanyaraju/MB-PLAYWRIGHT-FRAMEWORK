import { Page, expect, Locator } from '@playwright/test';
import { config } from '../config/config.ts'
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    //locators
    private readonly homeButton: Locator;
    private readonly features: Locator;
    private readonly explore: Locator;
    private readonly otcDesk: Locator;
    private readonly company: Locator;
    private readonly support: Locator;
    private readonly mbg: Locator;
    private readonly banner: Locator;
    private readonly subtext: Locator
    private readonly downloadBtn: Locator
    private readonly openAccountBtn: Locator
    private readonly mobileMenuButton : Locator
    private readonly mobileMenu : Locator
    //constructor
    constructor(page: Page) {
        super(page);
        this.homeButton = page.locator('[aria-label="Home"]').first();
        this.explore = page.locator('a:has-text("Explore")');
        this.features = page.locator('a:has-text("Features")');
        this.otcDesk = page.locator('a:has-text("OTC Desk")');
        this.company = page.locator('a:has-text("Company")');
        this.support = page.locator('a:has-text("Support")');
        this.mbg = page.locator('a:has-text("$MBG")');
        this.banner = page.getByRole('heading', { name: 'Crypto for everyone' });
        this.subtext = page.getByText('Simple, secure and speedy');
        this.downloadBtn = page.getByRole('link', { name: 'Download the app', exact: true });
        this.openAccountBtn = page.getByRole('link', { name: 'Open an account', exact: true });
        this.mobileMenuButton = page.locator('button[aria-label*="menu"], button:has(svg)').first();
        this.mobileMenu = page.locator('//*[@aria-labelledby="mobile-menu-title"]');

    }

    async navigate(): Promise<void> {
        await this.page.goto(config.baseUrl, { waitUntil: 'domcontentloaded' });
    }


    async verifyTopNavItemVisible(itemName: string): Promise<void> {
        const navItem = this.page.getByRole('link', { name: itemName, exact: true });
        await expect(navItem, `Top navigation item "${itemName}" is not visible`
        ).toBeVisible();
    }

    async clickTopNavItem(itemName: string): Promise<void> {
        const navItem = this.page.getByRole('link', { name: itemName, exact: true });
        await navItem.click();
    }

    async verifyNavLink(url: string, type: string): Promise<void> {
        if (type === 'sameTab') {
            await expect(this.page).toHaveURL(new RegExp(url));
        }
        if (type === 'newTab') {
            const [newPage] = await Promise.all([
                this.context.waitForEvent('page'),
                this.clickTopNavItem('$MBG')

            ]);
            await newPage.waitForLoadState('domcontentloaded');

            expect(newPage.url()).toContain(url);
        }
    }

    async setDesktopViewPort(): Promise<void> {
        await this.page.setViewportSize({
            width: 1440,
            height: 900
        });
    }

     async setMobileViewport(): Promise<void> {
    await this.page.setViewportSize({
      width: 390,
      height: 844
    });
     await this.page.waitForLoadState('domcontentloaded');
  }

   async verifyMobileMenuIconVisible(): Promise<void> {
    await expect(this.mobileMenuButton).toBeVisible();
  }

  async openMobileMenu(): Promise<void> {
    await this.mobileMenuButton.click();
  }
  async verifyMobileNavLinksVisible(): Promise<void> {
    await expect(this.mobileMenu.locator(this.features)).toBeVisible();
    await expect(this.mobileMenu.locator(this.explore)).toBeVisible();
  }

    async verifyHeroBannerVisible(): Promise<void> {
        await expect(this.banner).toBeVisible();
    }
    async verifyBannerSubtext(): Promise<void> {
        await expect(this.subtext).toBeVisible();
    }

    async verifyBannerHasCTA(): Promise<void> {
        await expect(this.downloadBtn).toBeVisible();
        await expect(this.openAccountBtn).toBeVisible();
    }


    async verifyDownloadAppRedirect(): Promise<void> {
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.downloadBtn.click()
        ]);

        await newPage.waitForLoadState('load');

        const url = newPage.url();

        expect(
            url.includes('play.google.com') ||
            url.includes('apps.apple.com')
        ).toBeTruthy();
    }

    async getTopNavigationUrls(): Promise<string[]> {
        const links = this.page.locator('nav a[href]');
        const count = await links.count();

        const urls: string[] = [];

        for (let i = 0; i < count; i++) {
            const href = await links.nth(i).getAttribute('href');

            if (href && !href.startsWith('javascript:') && !href.startsWith('#')) {
                const fullUrl = new URL(href, this.page.url()).toString();
                urls.push(fullUrl);
            }
        }

        return [...new Set(urls)];
    }

    async verifyTopNavigationLinksSuccessful(): Promise<void> {
        const urls = await this.getTopNavigationUrls();

        expect(urls.length).toBeGreaterThan(0);

        for (const url of urls) {
            const response = await this.page.request.get(url, {
                failOnStatusCode: false
            });

            expect(
                response.status(),
                `Broken link found: ${url} returned ${response.status()}`
            ).toBeLessThan(400);
        }
    }

    async verifyNoServerOrNotFoundErrors(): Promise<void> {
        const urls = await this.getTopNavigationUrls();

        for (const url of urls) {
            const response = await this.page.request.get(url, {
                failOnStatusCode: false
            });

            expect(
                [404, 500, 502, 503, 504],
                `Invalid status found for ${url}`
            ).not.toContain(response.status());
        }
    }
}