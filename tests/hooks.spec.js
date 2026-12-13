// beforeall: run only once before all the test cases started its execution
//after all :  run only once after all the test cases finished its execution
//before each: run before each test case
// after each : run after each test case 
//before all: visiting
//   before each: printing   tc: click   after each: title
//after all: closing

import {test} from '@playwright/test'
let page
test.beforeAll(async({browser})=>{
    page = await browser.newPage()
    await page.goto("http://www.google.com")
})

test.afterAll(async()=>{
    await page.close()
})

test.beforeEach(async()=>{
    console.log("before each")
})

test.afterEach(async()=>{
    console.log(await page.title())
})

test('clicking', async()=>{
    let w = await page.getByText('Gmail')
    await page.waitForTimeout(3000)
    await w.click()
    await page.waitForTimeout(3000)
})