//snapshot

import {test,expect} from '@playwright/test'

test('fullpagecomparison', async({page})=>{
    await page.goto("http://the-internet.herokuapp.com/login")
    await page.waitForTimeout(3000)

    //baseline image creation
    await expect(page).toHaveScreenshot('base.png', 
        {
            threshold:0.4,
            maxDiffPixels:600,
            maxDiffPixelRatio:0.8
        })
    await page.waitForTimeout(3000)
    
    //comparing the current screenshot and base line image
    await page.locator("#username").fill("hello")
    expect(await page.screenshot()).toMatchSnapshot('base.png')
    await page.waitForTimeout(3000)
    await page.close()
})