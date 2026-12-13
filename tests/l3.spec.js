import{test} from '@playwright/test'

test('css', async({page})=>{
    await page.goto("https://www.qapractice.com/practice-forms")
    
    //tagname and id  syntax: tagname#id
    //await page.locator("input#forms-first-name").fill("hi")
    
    //tagname and class  syntax: tagname.class
    //await page.locator("input.form-control").fill("hi")

    //tagname and attribute syntax: tagname[attribute='value']
    //await page.locator("input[data-testid='forms-first-name']").fill("hi")

    //tagname,classname and attribute syntax: tagname.classname[attribute='value']
    //await page.locator("input.form-control[data-testid='forms-first-name']").fill("hi")

    //tagname and prefix of attribute syntax: tagname[attribute^='prefix value']
    //await page.locator("input.form-control[data-testid^='forms-first']").fill("hi")

    //tagname and suffix of attribute syntax: tagname[attribute$='suffix value']
    //await page.locator("input.form-control[data-testid$='first-name']").fill("hi")

    //tagname and substring of attribute syntax: tagname[attribute*='substring value']
    //await page.locator("input[data-testid*='first-na']").fill("hi")

    //copy-> copy selector
    await page.locator("#forms-first-name").fill("hello")

    await page.waitForTimeout(3000)
    await page.close()
})