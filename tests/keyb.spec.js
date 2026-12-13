//npx playwright test keyb.spec.js --headed
//npx playwright test keyb.spec.js --headed --project=chromium
import {test} from '@playwright/test'

test('keyboardhandling',async function({page})
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    //press: combination
    //up and down : single key

    await page.getByPlaceholder('Username').fill("hi")

    //control_a
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Control+C')
    //password:tab
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')
    //paste
    await page.keyboard.press('Control+V')
    //login
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')
    //click
    await page.keyboard.down('Enter')
    await page.keyboard.up('Enter')
    await page.waitForTimeout(3000)
    //await page.close()
})