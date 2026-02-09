import { ChainablePromiseElement } from 'webdriverio';
export default class BasePage {
    async click(element: ChainablePromiseElement): Promise<void> {
        await (await element).waitForClickable({ timeout: 10000 });
        await (await element).click();
    }

    async setText(element: ChainablePromiseElement, text: string): Promise<void> {
        await (await element).waitForDisplayed({ timeout: 10000 });
        await (await element).setValue(text);
    }

    async getText(element: ChainablePromiseElement): Promise<string> {
        await (await element).waitForDisplayed({ timeout: 10000 });
        return await (await element).getText();
    }

    async waitForDisplayed(element: ChainablePromiseElement, timeout: number = 10000): Promise<void> {
        await (await element).waitForDisplayed({ timeout });
    }

    async waitForClickable(element: ChainablePromiseElement, timeout: number = 10000): Promise<void> {
        await (await element).waitForClickable({ timeout });
    }

    async isDisplayed(element: ChainablePromiseElement): Promise<boolean> {
        try {
            return await (await element).isDisplayed();
        } catch {
            return false;
        }
    }

    async getCurrentUrl(): Promise<string> {
        return await browser.getUrl();
    }

    async navigateTo(url: string): Promise<void> {
        await browser.url(url);
    }
}
