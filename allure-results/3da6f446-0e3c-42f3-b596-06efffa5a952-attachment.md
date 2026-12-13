# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sft.spec.js >> soft
- Location: tests\sft.spec.js:2:614

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "uahpp"
Received: "Google"
Timeout:  5000ms

Call log:
  - Expect "soft toHaveTitle" with timeout 5000ms
    13 × locator resolved to <html itemscope="" lang="en-IN" itemtype="http://schema.org/WebPage">…</html>
       - unexpected value "Google"

```

```yaml
- navigation:
  - link "About":
    - /url: https://about.google/?fg=1&utm_source=google-IN&utm_medium=referral&utm_campaign=hp-header
  - link "Store":
    - /url: https://store.google.com/IN?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IN
  - link "Gmail":
    - /url: https://mail.google.com/mail/
  - link "Search for Images":
    - /url: https://www.google.com/imghp?hl=en
    - text: Images
  - button "Google apps"
  - link "Sign in":
    - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/%3Fgws_rd%3Dssl&ec=futura_exp_og_so_72776762_e
- img "Google"
- search:
  - status
  - alert
  - button "Add files, tools, and select a model"
  - combobox "Search"
  - button "Search by voice"
  - button "Search by image"
  - button "AI Mode"
  - button "Create images"
  - button "Ask about files"
  - button "Brainstorm"
  - button "I'm Feeling Lucky"
- text: "Google offered in:"
- link "हिन्दी":
  - /url: https://www.google.com/setprefs?sig=0_yvQkoSYyTUh4w80BvXMUr1DtJ_0%3D&hl=hi&source=homepage&sa=X&ved=2ahUKEwjt9enfvsiYAxWQzDgGHZzMFnEQ2ZgBegQIARAo
- link "বাংলা":
  - /url: https://www.google.com/setprefs?sig=0_yvQkoSYyTUh4w80BvXMUr1DtJ_0%3D&hl=bn&source=homepage&sa=X&ved=2ahUKEwjt9enfvsiYAxWQzDgGHZzMFnEQ2ZgBegQIARAp
- link "తెలుగు":
  - /url: https://www.google.com/setprefs?sig=0_yvQkoSYyTUh4w80BvXMUr1DtJ_0%3D&hl=te&source=homepage&sa=X&ved=2ahUKEwjt9enfvsiYAxWQzDgGHZzMFnEQ2ZgBegQIARAq
- link "मराठी":
  - /url: https://www.google.com/setprefs?sig=0_yvQkoSYyTUh4w80BvXMUr1DtJ_0%3D&hl=mr&source=homepage&sa=X&ved=2ahUKEwjt9enfvsiYAxWQzDgGHZzMFnEQ2ZgBegQIARAr
- link "தமிழ்":
  - /url: https://www.google.com/setprefs?sig=0_yvQkoSYyTUh4w80BvXMUr1DtJ_0%3D&hl=ta&source=homepage&sa=X&ved=2ahUKEwjt9enfvsiYAxWQzDgGHZzMFnEQ2ZgBegQIARAs
- link "ગુજરાતી":
  - /url: https://www.google.com/setprefs?sig=0_yvQkoSYyTUh4w80BvXMUr1DtJ_0%3D&hl=gu&source=homepage&sa=X&ved=2ahUKEwjt9enfvsiYAxWQzDgGHZzMFnEQ2ZgBegQIARAt
- link "ಕನ್ನಡ":
  - /url: https://www.google.com/setprefs?sig=0_yvQkoSYyTUh4w80BvXMUr1DtJ_0%3D&hl=kn&source=homepage&sa=X&ved=2ahUKEwjt9enfvsiYAxWQzDgGHZzMFnEQ2ZgBegQIARAu
- link "മലയാളം":
  - /url: https://www.google.com/setprefs?sig=0_yvQkoSYyTUh4w80BvXMUr1DtJ_0%3D&hl=ml&source=homepage&sa=X&ved=2ahUKEwjt9enfvsiYAxWQzDgGHZzMFnEQ2ZgBegQIARAv
- link "ਪੰਜਾਬੀ":
  - /url: https://www.google.com/setprefs?sig=0_yvQkoSYyTUh4w80BvXMUr1DtJ_0%3D&hl=pa&source=homepage&sa=X&ved=2ahUKEwjt9enfvsiYAxWQzDgGHZzMFnEQ2ZgBegQIARAw
- contentinfo:
  - text: India
  - link "Advertising":
    - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
  - link "Business":
    - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
  - link "How Search works":
    - /url: https://google.com/search/howsearchworks/?fg=1
  - link "Privacy":
    - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
  - link "Terms":
    - /url: https://policies.google.com/terms?hl=en-IN&fg=1
  - button "Settings"
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
> 2  | 
     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^ Error: expect(page).toHaveTitle(expected) failed
  3  | test.skip('hard', async function({page})
  4  | {
  5  |     await page.goto("http://www.google.com")
  6  |     await page.waitForTimeout(3000)
  7  |     await expect(page).toHaveTitle("uahpp")
  8  |     console.log("hi")
  9  |     await page.waitForTimeout(3000)
  10 |     await page.close()
  11 | })
  12 | 
  13 | test('soft', async function({page})
  14 | {
  15 |     await page.goto("http://www.google.com")
  16 |     await page.waitForTimeout(3000)
  17 |     await expect.soft(page).toHaveTitle("uahpp")
  18 |     console.log("hi")
  19 |     await page.waitForTimeout(3000)
  20 |     await page.close()
  21 | })
```