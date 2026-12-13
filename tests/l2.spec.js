//getbylabel
//getbyrole
//getbytext
//getbytestid
//getbyplaceholder
//xpath
//css

import{test} from '@playwright/test'

test.skip('placeholder', async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder('Username').fill("Admin")

    await page.getByPlaceholder('Password').fill("admin123")

    //'webelement',{name: 'value'}

    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForTimeout(3000)
    await page.close()
})


test.skip('label', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/login")

    await page.getByLabel('Username').fill("Admin")

    await page.getByLabel('Password').fill("hello")

    //await page.getByRole('textbox',{name:'Password'}).fill("hello")


    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForTimeout(3000)
    await page.close()
})

test.skip('text', async({page})=>{
    await page.goto("https://www.google.com")
    
    await page.waitForTimeout(2000)
    await page.getByText('Gmail').click()

    await page.waitForTimeout(3000)
    await page.close()
})

test('testid', async({page})=>{
    await page.goto("https://www.qapractice.com/practice-forms")
    
    await page.getByTestId('forms-first-name').fill("hi")

    await page.getByTestId('forms-last-name').fill("hi")

    await page.waitForTimeout(3000)
    await page.close()
})