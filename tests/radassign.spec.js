import {test} from "@playwright/test";

test('radio', async function ({page}) 
{
    await page.goto("https://demo.automationtesting.in/Register.html")

    await page.locator("//*[@name='radiooptions' and @type='radio']").nth(1).click()
    await page.waitForTimeout(3000)

    await page.locator("//*[@name='radiooptions' and @type='radio']").first().click()
    await page.waitForTimeout(3000)

    await page.close()
})

test('checkbox', async function ({page}) 
{
    await page.goto("https://demo.automationtesting.in/Register.html")


    await page.locator("input#checkbox1").click()
    await page.waitForTimeout(3000)

    await page.locator("input#checkbox2").click()
    await page.waitForTimeout(3000)

    await page.locator("input#checkbox3").click()
    await page.waitForTimeout(3000)

    await page.close()
})