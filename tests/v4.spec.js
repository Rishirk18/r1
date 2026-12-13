import {test, expect} from '@playwright/test'

test('elementsnapshot', async({page})=>{
    await page.goto("http://www.facebook.com")
    await page.waitForTimeout(2000)
    let e = await page.locator("//*[@id='_R_1h6kqtmappb6amH1_']")
    await expect(e).toHaveScreenshot('ele.png')
    await e.fill("hello")
    await page.waitForTimeout(2000)
    expect(await e.screenshot()).toMatchSnapshot('ele.png')
    await page.waitForTimeout(2000)
})