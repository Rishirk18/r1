import {test} from "@playwright/test";

test.skip('buttons', async function ({page}) 
{
    await page.goto("https://www.letskodeit.com/practice")

    /*
    await page.locator("input#bmwradio").click()
    await page.waitForTimeout(3000)

    await page.locator("input#benzradio").click()
    await page.waitForTimeout(3000)

    await page.locator("input#hondaradio").click()
    await page.waitForTimeout(3000)
    */

    await page.locator("//*[@name='cars' and @type='radio']").first().click()
    await page.waitForTimeout(3000)

    await page.locator("//*[@name='cars' and @type='radio']").nth(1).click()
    await page.waitForTimeout(3000)

    await page.locator("//*[@name='cars' and @type='radio']").last().click()
    await page.waitForTimeout(3000)

    await page.close()
})

test.skip('checkbox', async function ({page}) 
{
    await page.goto("https://www.letskodeit.com/practice")

    /*
    await page.locator("input#bmwcheck").click()
    await page.waitForTimeout(3000)

    await page.locator("input#benzcheck").click()
    await page.waitForTimeout(3000)

    await page.locator("input#hondacheck").click()
    await page.waitForTimeout(3000)
    */

    await page.locator("//*[@name='cars' and @type='checkbox']").first().click()
    await page.waitForTimeout(3000)

    await page.locator("//*[@name='cars' and @type='checkbox']").nth(1).click()
    await page.waitForTimeout(3000)

    await page.locator("//*[@name='cars' and @type='checkbox']").last().click()
    await page.waitForTimeout(3000)

    await page.close()
})


test.skip('dropdown', async function ({page}) 
{
    await page.goto("https://www.letskodeit.com/practice")

    //index
    //value
    //visible text

    await page.locator("#carselect").selectOption({index:2})
    await page.waitForTimeout(3000)

    await page.locator("#carselect").selectOption("benz")
    await page.waitForTimeout(3000)

    await page.locator("#carselect").selectOption("BMW")
    await page.waitForTimeout(3000)

    await page.close()
})


test('listbox', async function ({page}) 
{
    await page.goto("https://www.letskodeit.com/practice")

    //index
    //value
    //visible text

    await page.locator("#multiple-select-example").selectOption([{index:0},{index:1}])
    await page.waitForTimeout(3000)

    await page.locator("#multiple-select-example").selectOption(["apple","orange","peach"])
    await page.waitForTimeout(3000)

    await page.locator("#multiple-select-example").selectOption(["Apple","Orange","Peach"])
    await page.waitForTimeout(3000)

    await page.close()
})