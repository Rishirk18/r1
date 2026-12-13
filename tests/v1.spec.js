//Visual regression testing
//fullpage screenshot

import {test} from '@playwright/test'

test.skip('fullpage', async({page})=>{

    await page.goto("http://www.google.com")
    await page.waitForTimeout(3000)

    await page.screenshot({path:'full.png',fullPage:true})
    await page.waitForTimeout(3000)
    await page.close()
})

//Element Screenshot
test('elementscreenshot', async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.waitForTimeout(3000)

    await page.getByPlaceholder("Username").screenshot({path:'user.png'})
    await page.waitForTimeout(3000)
    await page.close()
})