//browser context: separate browser profile inside the browser
//will be isolated, no cookie storage
//each browser context will have multiple pages

import{test} from '@playwright/test'
test('navigationbetweentabs', async({browser})=>{
    let context = await browser.newContext()
    let page1 = await context.newPage()
    let page2 = await context.newPage()

    await page1.goto("http://www.google.com")
    await page2.goto("http://www.facebook.com")
    //page1
    await page1.bringToFront()
    console.log("tab title ", await page1.title())
    //page2
    await page2.bringToFront()
    console.log("tab title ", await page2.title())
    //page
    await page1.bringToFront()
    await page1.waitForTimeout(3000)
    let ele = await page1.getByText('Gmail')
    await ele.click()
    await page1.waitForTimeout(2000)
    await page2.waitForTimeout(2000)
    await page1.close()
    await page2.close()
})