import{test} from '@playwright/test'

test('visiting', async({page})=>{
    await page.goto("http://www.google.com")

    await page.waitForTimeout(3000)
    await page.close()
})

//headless: npx playwright test filename.spec.js
//headed: npx playwright test filename.spec.js --headed