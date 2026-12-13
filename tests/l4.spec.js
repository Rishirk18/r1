import{test} from '@playwright/test'

test('xpath', async({page})=>{
    await page.goto("https://www.qapractice.com/practice-forms")
    //xpath: xml path language

    //relative xpath: starts with //
    //syntax: //*[@attribute='value'] or //tagname[@attribute='value']

    await page.locator("//*[@data-testid='forms-first-name']").fill("hi")

    //await page.locator("//input[@data-testid='forms-last-name']").fill("hello")

    //copy->copy xpath

    await page.locator("//*[@id='forms-last-name']").fill("hello")

    await page.waitForTimeout(3000)
    await page.close()
})