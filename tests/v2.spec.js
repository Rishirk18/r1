//Masking
import {test} from '@playwright/test'

test('masking', async({page})=>{

    await page.goto("http://www.google.com")
    await page.waitForTimeout(3000)

    let element = await page.locator("#sI1XGe > div.naW5gc.uZekje > svg > path")

    await page.waitForTimeout(3000)

    await page.screenshot({
        path: 'm1.png',
        mask:[element],
        maskColor: "#FFFF00"
    })
    await page.waitForTimeout(2000)
    await page.close()
})