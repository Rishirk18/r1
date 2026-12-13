# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: v1.spec.js >> elementscreenshot
- Location: tests\v1.spec.js:16:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  1  | //Visual regression testing
  2  | //fullpage screenshot
  3  | 
  4  | import {test} from '@playwright/test'
  5  | 
  6  | test.skip('fullpage', async({page})=>{
  7  | 
  8  |     await page.goto("http://www.google.com")
  9  |     await page.waitForTimeout(3000)
  10 | 
  11 |     await page.screenshot({path:'full.png',fullPage:true})
  12 |     await page.waitForTimeout(3000)
  13 |     await page.close()
  14 | })
  15 | 
  16 | test('elementscreenshot', async({page})=>{
> 17 |     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  18 |     await page.waitForTimeout(3000)
  19 | 
  20 |     await page.getByPlaceholder("Username").screenshot({path:'user.png'})
  21 |     await page.waitForTimeout(3000)
  22 |     await page.close()
  23 | })
```