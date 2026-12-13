# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hooks.spec.js >> clicking
- Location: tests\hooks.spec.js:28:1

# Error details

```
Error: browserType.launch: Executable doesn't exist at C:\Users\admin\AppData\Local\ms-playwright\webkit-2388\Playwright.exe
╔════════════════════════════════════════════════════════════╗
║ Looks like Playwright was just installed or updated.       ║
║ Please run the following command to download new browsers: ║
║                                                            ║
║     npx playwright install                                 ║
║                                                            ║
║ <3 Playwright Team                                         ║
╚════════════════════════════════════════════════════════════╝
```

```
TypeError: Cannot read properties of undefined (reading 'close')
```

# Test source

```ts
  1  | // beforeall: run only once before all the test cases started its execution
  2  | //after all :  run only once after all the test cases finished its execution
  3  | //before each: run before each test case
  4  | // after each : run after each test case 
  5  | //before all: visiting
  6  | //   before each: printing   tc: click   after each: title
  7  | //after all: closing
  8  | 
  9  | import {test} from '@playwright/test'
  10 | let page
  11 | test.beforeAll(async({browser})=>{
  12 |     page = await browser.newPage()
  13 |     await page.goto("http://www.google.com")
  14 | })
  15 | 
  16 | test.afterAll(async()=>{
> 17 |     await page.close()
     |                ^ TypeError: Cannot read properties of undefined (reading 'close')
  18 | })
  19 | 
  20 | test.beforeEach(async()=>{
  21 |     console.log("before each")
  22 | })
  23 | 
  24 | test.afterEach(async()=>{
  25 |     console.log(await page.title())
  26 | })
  27 | 
  28 | test('clicking', async()=>{
  29 |     let w = await page.getByText('Gmail')
  30 |     await page.waitForTimeout(3000)
  31 |     await w.click()
  32 |     await page.waitForTimeout(3000)
  33 | })
```