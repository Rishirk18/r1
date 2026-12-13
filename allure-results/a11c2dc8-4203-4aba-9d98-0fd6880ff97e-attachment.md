# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: v3.spec.js >> fullpagecomparison
- Location: tests\v3.spec.js:5:1

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  1791 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: base.png

Call log:
  - Expect "toHaveScreenshot(base.png)" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 1791 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 1791 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - link "About" [ref=e4] [cursor=pointer]:
      - /url: https://about.google/?fg=1&utm_source=google-IN&utm_medium=referral&utm_campaign=hp-header
    - link "Store" [ref=e5] [cursor=pointer]:
      - /url: https://store.google.com/IN?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IN
    - generic [ref=e7]:
      - generic [ref=e8]:
        - link "Gmail" [ref=e10] [cursor=pointer]:
          - /url: https://mail.google.com/mail/
        - link "Search for Images" [ref=e12] [cursor=pointer]:
          - /url: https://www.google.com/imghp?hl=en
          - text: Images
      - button "Google apps" [ref=e15] [cursor=pointer]
      - link "Sign in" [ref=e20] [cursor=pointer]:
        - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/&ec=futura_exp_og_so_72776762_e
  - img "Google" [ref=e23]
  - search [ref=e26]:
    - generic [ref=e28]:
      - generic [ref=e30]:
        - combobox "Search" [ref=e37]
        - generic [ref=e38]:
          - generic [ref=e39]:
            - button "Search by voice" [ref=e40] [cursor=pointer]
            - button "Search by image" [ref=e43] [cursor=pointer]
          - link "AI Mode" [ref=e46] [cursor=pointer]
      - generic [ref=e54]:
        - button "Google Search" [ref=e55] [cursor=pointer]
        - button "I'm Feeling Lucky" [ref=e56] [cursor=pointer]
  - generic [ref=e57]:
    - generic:
      - generic:
        - generic:
          - generic:
            - generic:
              - generic:
                - generic:
                  - generic:
                    - dialog "Choose Chrome, the browser built by Google":
                      - generic [ref=e67]:
                        - generic [ref=e68]:
                          - heading "Choose Chrome, the browser built by Google" [level=2] [ref=e69]
                          - generic [ref=e70]: Try a fast, secure browser with automatic updates
                        - generic [ref=e71]:
                          - button "Do not use Chrome" [ref=e72] [cursor=pointer]
                          - button "Download Chrome" [ref=e75] [cursor=pointer]
                        - generic [ref=e84]:
                          - generic [ref=e85]:
                            - text: By downloading Chrome, you agree to the
                            - link "Google Terms of Service" [ref=e86] [cursor=pointer]:
                              - /url: https://policies.google.com/terms
                            - text: and
                            - link "Chrome and ChromeOS Additional Terms of Service" [ref=e87] [cursor=pointer]:
                              - /url: https://www.google.com/chrome/terms/
                            - text: .
                          - generic [ref=e89]:
                            - checkbox "Help make Google Chrome better by automatically sending usage statistics and crash reports to Google. Learn more about automatic reports." [checked] [ref=e90]
                            - generic [ref=e91]:
                              - text: Help make Google Chrome better by automatically sending usage statistics and crash reports to Google.
                              - link "Learn more about automatic reports" [ref=e92] [cursor=pointer]:
                                - /url: https://support.google.com/chrome/answer/96817
                              - text: .
    - generic [ref=e94]:
      - text: "Google offered in:"
      - link "हिन्दी" [ref=e95] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_3sl22xYloBxSxFySylu42-AbbS8%3D&hl=hi&source=homepage&sa=X&ved=2ahUKEwicsfXKgMuYAxWeS2cHHWs3GMoQ2ZgBegQIARAW
      - link "বাংলা" [ref=e96] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_3sl22xYloBxSxFySylu42-AbbS8%3D&hl=bn&source=homepage&sa=X&ved=2ahUKEwicsfXKgMuYAxWeS2cHHWs3GMoQ2ZgBegQIARAX
      - link "తెలుగు" [ref=e97] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_3sl22xYloBxSxFySylu42-AbbS8%3D&hl=te&source=homepage&sa=X&ved=2ahUKEwicsfXKgMuYAxWeS2cHHWs3GMoQ2ZgBegQIARAY
      - link "मराठी" [ref=e98] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_3sl22xYloBxSxFySylu42-AbbS8%3D&hl=mr&source=homepage&sa=X&ved=2ahUKEwicsfXKgMuYAxWeS2cHHWs3GMoQ2ZgBegQIARAZ
      - link "தமிழ்" [ref=e99] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_3sl22xYloBxSxFySylu42-AbbS8%3D&hl=ta&source=homepage&sa=X&ved=2ahUKEwicsfXKgMuYAxWeS2cHHWs3GMoQ2ZgBegQIARAa
      - link "ગુજરાતી" [ref=e100] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_3sl22xYloBxSxFySylu42-AbbS8%3D&hl=gu&source=homepage&sa=X&ved=2ahUKEwicsfXKgMuYAxWeS2cHHWs3GMoQ2ZgBegQIARAb
      - link "ಕನ್ನಡ" [ref=e101] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_3sl22xYloBxSxFySylu42-AbbS8%3D&hl=kn&source=homepage&sa=X&ved=2ahUKEwicsfXKgMuYAxWeS2cHHWs3GMoQ2ZgBegQIARAc
      - link "മലയാളം" [ref=e102] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_3sl22xYloBxSxFySylu42-AbbS8%3D&hl=ml&source=homepage&sa=X&ved=2ahUKEwicsfXKgMuYAxWeS2cHHWs3GMoQ2ZgBegQIARAd
      - link "ਪੰਜਾਬੀ" [ref=e103] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_3sl22xYloBxSxFySylu42-AbbS8%3D&hl=pa&source=homepage&sa=X&ved=2ahUKEwicsfXKgMuYAxWeS2cHHWs3GMoQ2ZgBegQIARAe
  - contentinfo [ref=e105]:
    - generic [ref=e106]: India
    - generic [ref=e107]:
      - generic [ref=e108]:
        - link "Advertising" [ref=e109] [cursor=pointer]:
          - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
        - link "Business" [ref=e110] [cursor=pointer]:
          - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
        - link "How Search works" [ref=e111] [cursor=pointer]:
          - /url: https://google.com/search/howsearchworks/?fg=1
      - generic [ref=e112]:
        - link "Privacy" [ref=e113] [cursor=pointer]:
          - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
        - link "Terms" [ref=e114] [cursor=pointer]:
          - /url: https://policies.google.com/terms?hl=en-IN&fg=1
        - button "Settings" [ref=e118] [cursor=pointer]
```

# Test source

```ts
  1  | //snapshot
  2  | 
  3  | import {test,expect} from '@playwright/test'
  4  | 
  5  | test('fullpagecomparison', async({page})=>{
  6  |     await page.goto("http://www.google.com")
  7  |     await page.waitForTimeout(3000)
  8  | 
  9  |     //baseline image creation
> 10 |     await expect(page).toHaveScreenshot('base.png')
     |                        ^ Error: expect(page).toHaveScreenshot(expected) failed
  11 |     await page.waitForTimeout(3000)
  12 |     await page.locator("#ti6dpd").fill("hello")
  13 | 
  14 |     //comparing the current screenshot and base line image
  15 |     expect(await page.screenshot()).toMatchSnapshot('base.png')
  16 |     await page.waitForTimeout(3000)
  17 |     await page.close()
  18 | })
```