import {test, expect} from '@playwright/test'

test.skip('hard', async function({page})
{
    await page.goto("http://www.google.com")
    await page.waitForTimeout(3000)
    await expect(page).toHaveTitle("uahpp")
    console.log("hi")
    await page.waitForTimeout(3000)
    await page.close()
})

test('soft', async function({page})
{
    await page.goto("http://www.google.com")
    await page.waitForTimeout(3000)
    await expect.soft(page).toHaveTitle("uahpp")
    console.log("hi")
    await page.waitForTimeout(3000)
    await page.close()
})