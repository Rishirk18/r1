import{test, expect} from '@playwright/test'

test.skip('alert', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    //dialog window handler
    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain("I am an alert box")
        await page.waitForTimeout(3000)
        await dialog.accept()
    })

    await page.locator("#alertBtn").click()
})

test.skip('confirm box', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    //dialog window handler
    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain("Press a button!")
        await page.waitForTimeout(3000)
        await dialog.accept()//dismiss()
    })

    await page.locator("#confirmBtn").click()
})

test('prompt box', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    //dialog window handler
    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain("Please enter your name:")
        await page.waitForTimeout(3000)
        await dialog.accept("rishi")//dismiss()
    })

    await page.locator("#promptBtn").click()
})