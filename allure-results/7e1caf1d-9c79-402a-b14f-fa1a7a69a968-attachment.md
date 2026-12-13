# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: radassign1.spec.js >> textbox
- Location: tests\radassign1.spec.js:3:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\admin\AppData\Local\ms-playwright\webkit-2388\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=41348
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::startSessionAdmission(0) 7552260916687771519
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::setCurrentSession(0) 7552260916687771519, size = 2
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::startSessionAdmission(0) 7552260916687771519 returning true
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::dumpSessionStates(0)  Sessions:
[pid=41348][err] (82C2E1BCD10E5FD3): Video, Autoplaying, 
[pid=41348][err] 
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::startSessionAdmission(0) 9422341571489980371
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::setCurrentSession(0) 9422341571489980371, size = 1
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::startSessionAdmission(0) 9422341571489980371 returning true
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::startSessionAdmission(0) 9422341571489980371
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::setCurrentSession(0) 9422341571489980371, size = 1
[pid=41348][err] [WebKitWin:Media:-] MediaSessionManagerInterface::startSessionAdmission(0) 9422341571489980371 returning true
Call log:
  - waiting for locator('#basicBootstrapForm > div:nth-child(10) > div > span > span.selection > span')
    - locator resolved to <span tabindex="-1" role="combobox" aria-haspopup="true" aria-expanded="false" aria-labelledby="select2-country-container" class="select2-selection select2-selection--single">…</span>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <iframe vspace="0" hspace="0" width="402" height="335" tabindex="0" id="aswift_4" scrolling="no" name="aswift_4" frameborder="0" marginwidth="0" marginheight="0" title="Advertisement" allowtransparency="true" data-load-complete="true" aria-label="Advertisement" data-google-container-id="a!5" data-google-query-id="CKzN3O-8yJgDFd8QtwAdh08JJg" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation" src="https://googleads.g.…></iframe> from <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
  - retrying click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - element is outside of the viewport
  - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <li list-select="" class="ng-scope">…</li> from <div class="form-group">…</div> subtree intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe vspace="0" hspace="0" width="402" height="335" tabindex="0" id="aswift_4" scrolling="no" name="aswift_4" frameborder="0" marginwidth="0" marginheight="0" title="Advertisement" allowtransparency="true" data-load-complete="true" aria-label="Advertisement" data-google-container-id="a!5" data-google-query-id="CKzN3O-8yJgDFd8QtwAdh08JJg" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation" src="https://googleads.g.…></iframe> from <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - element is outside of the viewport
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <li list-select="" class="ng-scope">…</li> from <div class="form-group">…</div> subtree intercepts pointer events
  2 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe vspace="0" hspace="0" width="402" height="335" tabindex="0" id="aswift_4" scrolling="no" name="aswift_4" frameborder="0" marginwidth="0" marginheight="0" title="Advertisement" allowtransparency="true" data-load-complete="true" aria-label="Advertisement" data-google-container-id="a!5" data-google-query-id="CKzN3O-8yJgDFd8QtwAdh08JJg" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation" src="https://googleads.g.…></iframe> from <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <li list-select="" class="ng-scope">…</li> from <div class="form-group">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test('textbox',async function({page})
  4  | {
  5  |     await page.goto("https://demo.automationtesting.in/Register.html")
  6  | 
  7  |     await page.getByPlaceholder('First Name').fill("Rishi")
  8  |     await page.getByPlaceholder('Last Name').fill("M")
  9  |     await page.locator('#basicBootstrapForm > div:nth-child(2) > div > textarea').fill("Coimbatore")
  10 |     await page.locator("#eid > input").fill("awsef@gmail.com")
  11 |     await page.locator("#basicBootstrapForm > div:nth-child(4) > div > input").fill("9087654321")
  12 |     await page.locator("#msdd").click()
  13 |     await page.locator('ul.ui-autocomplete').getByText('English',{exact:true}).click()
  14 |     await page.locator("#section > div > div").click()
  15 |     await page.waitForTimeout(3000)
  16 |     await page.locator("select#Skills").selectOption("C++")
  17 |     await page.waitForTimeout(3000)
> 18 |     await page.locator("#basicBootstrapForm > div:nth-child(10) > div > span > span.selection > span").click()
     |                                                                                                        ^ Error: locator.click: Target page, context or browser has been closed
  19 |     await page.waitForTimeout(3000)
  20 |     //await page.locator('#select2-country-results').getByText('India',{exact:true}).click()
  21 |     await page.getByRole('treeitem',{name:'India'}).click()
  22 |     await page.waitForTimeout(3000)
  23 |     await page.close()
  24 | })
```