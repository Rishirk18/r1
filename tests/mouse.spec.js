import {test} from "@playwright/test";

test.skip('mousehandling', async function ({page}) 
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    //await page.getByRole('button',{name:'Login'}).click()

    //await page.getByRole('button',{name:'Login'}).dblclick()

    await page.getByRole('button',{name:'Login'}).click({button:'right'})
    
    await page.waitForTimeout(3000)
    await page.close()
})


test.skip('mousehovering', async function ({page}) 
{
    await page.goto("https://www.google.com")

    let element = await page.getByText('Gmail')
    
    await page.waitForTimeout(3000)
    await element.hover()
    await element.click()
    await page.waitForTimeout(3000)
    await page.close()
})


test('draganddrop', async function ({page}) 
{
    await page.goto("https://www.jqueryui.com/droppable/")

    //iframe: inframe
    //elements-> frame=> switch ur control to that frame

    let f = await page.frameLocator("#content > iframe")
    
    let e1 = await f.locator("div#draggable")
    let e2 = await f.locator("div#droppable")
    await page.waitForTimeout(3000)

    await e1.dragTo(e2)
    await page.waitForTimeout(3000)
    await page.close()
})