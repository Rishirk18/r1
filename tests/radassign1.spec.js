import test from "@playwright/test";

test('textbox',async function({page})
{
    await page.goto("https://demo.automationtesting.in/Register.html")

    await page.getByPlaceholder('First Name').fill("Rishi")
    await page.getByPlaceholder('Last Name').fill("M")
    await page.locator('#basicBootstrapForm > div:nth-child(2) > div > textarea').fill("Coimbatore")
    await page.locator("#eid > input").fill("awsef@gmail.com")
    await page.locator("#basicBootstrapForm > div:nth-child(4) > div > input").fill("9087654321")
    await page.locator("#msdd").click()
    await page.locator('ul.ui-autocomplete').getByText('English',{exact:true}).click()
    await page.locator("#section > div > div").click()
    await page.waitForTimeout(3000)
    await page.locator("select#Skills").selectOption("C++")
    await page.waitForTimeout(3000)
    await page.locator("#basicBootstrapForm > div:nth-child(10) > div > span > span.selection > span").click()
    await page.waitForTimeout(3000)
    //await page.locator('#select2-country-results').getByText('India',{exact:true}).click()
    await page.getByRole('treeitem',{name:'India'}).click()
    await page.waitForTimeout(3000)
    await page.close()
})