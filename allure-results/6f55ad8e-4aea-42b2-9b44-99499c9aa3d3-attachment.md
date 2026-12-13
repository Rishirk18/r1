# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dt.spec.js >> Login test with Adminandadmin123
- Location: tests\dt.spec.js:8:5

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
  1  | import {test} from '@playwright/test'
  2  | 
  3  | let logindata = require('./logindata.json')
  4  | //for each loop
  5  | 
  6  | logindata.forEach(function(data)
  7  | {
  8  |     test('Login test with '+ data.username + 'and' + data.password,
  9  |         async function({page})
  10 |         {
> 11 |             await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
     |                        ^ Error: page.goto: Test timeout of 30000ms exceeded.
  12 |             await page.getByPlaceholder("Username").fill(data.username)
  13 |             await page.getByPlaceholder("Password").fill(data.password)
  14 | 
  15 |             await page.getByRole('button',{name:'Login'}).click()
  16 |             if(data.result==='success')
  17 |             {
  18 |                 console.log("passed")
  19 |             }
  20 |             else
  21 |             {
  22 |                 console.log("failed")
  23 |             }
  24 |         }
  25 |     )
  26 | })
```