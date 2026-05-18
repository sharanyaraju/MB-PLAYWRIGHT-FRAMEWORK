import { Page, expect, Locator } from '@playwright/test';
import { config } from '../config/config.ts'
import { BasePage } from './BasePage';

export class ExplorePage extends BasePage {

    private readonly spotDesc: Locator;
    private readonly numericScore: Locator;
    private readonly sentiment: Locator;
    private readonly tradingTableRow: Locator;
    private readonly gainerButton: Locator;
    private readonly losersButton: Locator;


    constructor(page: Page) {
        super(page);
        this.spotDesc = page.locator(`//h2[contains(text(),'Spot market')]/../p`);
        this.numericScore = page.locator(`//h3[contains(text(),'Market sentiment')]/../div/div[1]`);
        this.sentiment = page.locator(`//h3[contains(text(),'Market sentiment')]/../div/div[2]`);
        this.tradingTableRow = page.locator(`//table/tbody/tr`)
        this.gainerButton = page.getByRole('button', { name: 'Gainers', exact: true });
        this.losersButton = page.getByRole('button', { name: 'Losers', exact: true });

    }

    async verifyItemVisible(itemName: string): Promise<void> {
        await this.page.waitForLoadState('load');
        const navItem = this.page.getByRole('heading', { name: itemName, exact: true });
        await expect(navItem, `Item "${itemName}" is not visible`
        ).toBeVisible();
    }
    async verifyspotdes(text: string): Promise<void> {
        expect(await this.spotDesc.textContent()).toContain(text);
    }

    async verifynumericscore(): Promise<void> {
        const text = await this.numericScore.textContent();
        expect(text?.trim()).toMatch(/^\d+(\.\d+)?$/);
    }
    private readonly validSentiments: string[] = [
        'Fear',
        'Extreme Fear',
        'Neutral',
        'Greed',
        'Extreme Greed'
    ];

    async verifysentiment(): Promise<void> {
        const text = (await this.sentiment.textContent())?.trim() ?? '';
        const isValid = this.validSentiments.some(sentiment =>
            text!.includes(sentiment)
        );

        expect(isValid).toBeTruthy();
    }

    async verifyMinRows(min: number): Promise<void> {
        const count = await this.tradingTableRow.count();
        expect(count).toBeGreaterThanOrEqual(min);
    }

    async verifyRowsNotEmpty(): Promise<void> {

        const count = await this.tradingTableRow.count();

        for (let i = 0; i < count; i++) {
            const rowText = await this.tradingTableRow.nth(i).locator('td[id*="displayName"] div div span').first().textContent();
            expect(rowText?.trim().length).toBeGreaterThan(0);
        }
    }

    async verifyFieldsFromTable(fields: string[]): Promise<void> {
        const rows = this.tradingTableRow;
        const count = await rows.count();
        for (let i = 0; i < count; i++) {
            const row = rows.nth(i);
            for (const field of fields) {
                switch (field) {
                    case 'displayName':
                        await expect(row.locator('td[id*="displayName"]')).toBeVisible();
                        break;
                    case 'price':
                        await expect(row.locator('td[id*="price"]')).toBeVisible();
                        break;
                    case 'change':
                        await expect(row.locator('td[id*="change"]')).toBeVisible();
                        break;
                    case 'week-chart':
                        await expect(row.locator('td[id*="week-chart"]')).toBeVisible();
                        break;
                }
            }
        }

    }

    async buttonvisibility(itemName: string): Promise<void> {
        await this.page.waitForLoadState('load');
        const navItem = this.page.getByRole('button', { name: itemName, exact: true });
        await expect(navItem, `Item "${itemName}" is not visible`
        ).toBeVisible();
    }

    async clickonTab(buttonName: string): Promise<void> {
        switch (buttonName) {
            case 'Gainers':
                await this.gainerButton.click();
                break;
            case 'Losers':
                await this.losersButton.click();
                break;
            default:
                throw new Error(`Invalid button name: ${buttonName}`);
        }

    }

    async verifyTabSelected(tabName: string) {
        const tab = this.page.getByRole('button', {
            name: tabName
        });

        await expect(tab).toHaveClass(/bg-lighter/);
    }

}