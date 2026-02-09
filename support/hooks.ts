import { Before, After, Status } from '@cucumber/cucumber';
import * as dotenv from 'dotenv';

dotenv.config();

Before(async function () {
    await browser.maximizeWindow();
    await browser.deleteAllCookies();
});

After(async function (scenario) {
    if (scenario.result?.status === Status.FAILED) {
        const screenshot = await browser.takeScreenshot();
        this.attach(screenshot, 'image/png');
    }
});
