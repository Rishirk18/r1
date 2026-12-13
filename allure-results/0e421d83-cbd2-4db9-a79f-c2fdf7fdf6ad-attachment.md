# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: v2.spec.js >> fullpage
- Location: tests\v2.spec.js:3:1

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import {test} from '@playwright/test'
  2  | 
  3  | test('fullpage', async({page})=>{
  4  | 
> 5  |     await page.goto("http://www.google.com")
     |                ^ Error: page.goto: Target page, context or browser has been closed
  6  |     await page.waitForTimeout(3000)
  7  | 
  8  |     let element = await page.locator("#sI1XGe > div.naW5gc.uZekje > svg > path")
  9  | 
  10 |     await page.waitForTimeout(3000)
  11 | 
  12 |     await page.screenshot({
  13 |         path: 'm1.png',
  14 |         mask:[element],
  15 |         maskColor: "#FFFF00"
  16 |     })
  17 |     await page.waitForTimeout(2000)
  18 |     await page.close()
  19 | })
```