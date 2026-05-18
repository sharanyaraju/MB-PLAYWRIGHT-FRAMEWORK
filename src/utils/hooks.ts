/// <reference types="node" />
import { Before, After, BeforeAll, AfterAll, ITestCaseHookParameter, Status, setDefaultTimeout } from '@cucumber/cucumber';
import * as fs from 'fs';
import * as path from 'path';
import { CustomWorld } from '../utils/world';
import { chromium, firefox, webkit, Browser } from '@playwright/test';

let browser: Browser;
setDefaultTimeout(30000);

BeforeAll(async function () {
    const browserName = process.env.BROWSER || 'chromium';
    const headless = process.env.HEADLESS === 'true';

    if (browserName === 'firefox') {
        browser = await firefox.launch({ headless });
    } else if (browserName === 'webkit') {
        browser = await webkit.launch({ headless });
    } else {
        browser = await chromium.launch({ headless });
    }

    console.log(`Running tests on browser: ${browserName}`);
});

Before(async function (this: CustomWorld) {

    this.browser = browser;
    this.context = await browser.newContext();
    this.page = await this.context.newPage();
    this.page.setDefaultTimeout(30000);
    this.page.setDefaultNavigationTimeout(60000);
});

After(async function (this: CustomWorld, scenario: ITestCaseHookParameter) { //current scenatrio

    if (this.page) {
        try {
            const screenshotDir = 'reports/screenshots';
            fs.mkdirSync(screenshotDir, { recursive: true });
            const scenarioName = scenario.pickle.name.replace(/\s+/g, '_');
            const filePath = path.join(screenshotDir, `${scenarioName}.png`);

            const screenshot = await this.page.screenshot({ fullPage: true, path: filePath });

            await this.attach(screenshot.toString('base64'), 'base64:image/png');
        } catch (e) {
            console.log('Screenshot failed:', e);
        }
    }
    await this.page?.close();
    await this.context?.close();
});

AfterAll(async function () {
    await browser?.close();
});