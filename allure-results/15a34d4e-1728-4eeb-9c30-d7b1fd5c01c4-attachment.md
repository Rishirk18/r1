# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: bc.spec.js >> navigationbetweentabs
- Location: tests/bc.spec.js:6:1

# Error details

```
Error: page.goto: Operation was cancelled; maybe frame was detached?
Call log:
  - navigating to "http://www.facebook.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - link "About" [ref=e4]:
      - /url: https://about.google/?fg=1&utm_source=google-IN&utm_medium=referral&utm_campaign=hp-header
    - link "Store" [ref=e5]:
      - /url: https://store.google.com/IN?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IN
    - generic [ref=e7]:
      - generic [ref=e8]:
        - link "Gmail" [ref=e10]:
          - /url: https://mail.google.com/mail/
        - link "Search for Images" [ref=e12]:
          - /url: https://www.google.com/imghp?hl=en
          - text: Images
      - button "Google apps" [ref=e15] [cursor=pointer]
      - link "Sign in" [ref=e20]:
        - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/%3Fgws_rd%3Dssl&ec=futura_exp_og_so_72776762_e
  - img "Google" [ref=e23]
  - search [ref=e31]:
    - generic [ref=e33]:
      - generic [ref=e35]:
        - combobox "Search" [active] [ref=e42]
        - generic [ref=e43]:
          - generic [ref=e44]:
            - button "Search by voice" [ref=e45] [cursor=pointer]
            - button "Search by image" [ref=e48] [cursor=pointer]
          - link "AI Mode" [ref=e51] [cursor=pointer]
      - generic [ref=e59]:
        - button "Google Search" [ref=e60] [cursor=pointer]
        - button "I'm Feeling Lucky" [ref=e61] [cursor=pointer]
  - generic [ref=e64]:
    - text: "Google offered in:"
    - link "हिन्दी" [ref=e65]:
      - /url: https://www.google.com/setprefs?sig=0_AJcrFOkrLgsVY4vs0MGdUJIuOoY%3D&hl=hi&source=homepage&sa=X&ved=2ahUKEwjp6fi1x8-YAxW1zDgGHWVlLH8Q2ZgBegQIARAW
    - link "বাংলা" [ref=e66]:
      - /url: https://www.google.com/setprefs?sig=0_AJcrFOkrLgsVY4vs0MGdUJIuOoY%3D&hl=bn&source=homepage&sa=X&ved=2ahUKEwjp6fi1x8-YAxW1zDgGHWVlLH8Q2ZgBegQIARAX
    - link "తెలుగు" [ref=e67]:
      - /url: https://www.google.com/setprefs?sig=0_AJcrFOkrLgsVY4vs0MGdUJIuOoY%3D&hl=te&source=homepage&sa=X&ved=2ahUKEwjp6fi1x8-YAxW1zDgGHWVlLH8Q2ZgBegQIARAY
    - link "मराठी" [ref=e68]:
      - /url: https://www.google.com/setprefs?sig=0_AJcrFOkrLgsVY4vs0MGdUJIuOoY%3D&hl=mr&source=homepage&sa=X&ved=2ahUKEwjp6fi1x8-YAxW1zDgGHWVlLH8Q2ZgBegQIARAZ
    - link "தமிழ்" [ref=e69]:
      - /url: https://www.google.com/setprefs?sig=0_AJcrFOkrLgsVY4vs0MGdUJIuOoY%3D&hl=ta&source=homepage&sa=X&ved=2ahUKEwjp6fi1x8-YAxW1zDgGHWVlLH8Q2ZgBegQIARAa
    - link "ગુજરાતી" [ref=e70]:
      - /url: https://www.google.com/setprefs?sig=0_AJcrFOkrLgsVY4vs0MGdUJIuOoY%3D&hl=gu&source=homepage&sa=X&ved=2ahUKEwjp6fi1x8-YAxW1zDgGHWVlLH8Q2ZgBegQIARAb
    - link "ಕನ್ನಡ" [ref=e71]:
      - /url: https://www.google.com/setprefs?sig=0_AJcrFOkrLgsVY4vs0MGdUJIuOoY%3D&hl=kn&source=homepage&sa=X&ved=2ahUKEwjp6fi1x8-YAxW1zDgGHWVlLH8Q2ZgBegQIARAc
    - link "മലയാളം" [ref=e72]:
      - /url: https://www.google.com/setprefs?sig=0_AJcrFOkrLgsVY4vs0MGdUJIuOoY%3D&hl=ml&source=homepage&sa=X&ved=2ahUKEwjp6fi1x8-YAxW1zDgGHWVlLH8Q2ZgBegQIARAd
    - link "ਪੰਜਾਬੀ" [ref=e73]:
      - /url: https://www.google.com/setprefs?sig=0_AJcrFOkrLgsVY4vs0MGdUJIuOoY%3D&hl=pa&source=homepage&sa=X&ved=2ahUKEwjp6fi1x8-YAxW1zDgGHWVlLH8Q2ZgBegQIARAe
  - contentinfo [ref=e75]:
    - generic [ref=e76]: India
    - generic [ref=e77]:
      - generic [ref=e78]:
        - link "Advertising" [ref=e79]:
          - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
        - link "Business" [ref=e80]:
          - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
        - link "How Search works" [ref=e81]:
          - /url: https://google.com/search/howsearchworks/?fg=1
      - generic [ref=e82]:
        - link "Privacy" [ref=e83]:
          - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
        - link "Terms" [ref=e84]:
          - /url: https://policies.google.com/terms?hl=en-IN&fg=1
        - button "Settings" [ref=e88] [cursor=pointer]
```

# Test source

```ts
  1  | //browser context: separate browser profile inside the browser
  2  | //will be isolated, no cookie storage
  3  | //each browser context will have multiple pages
  4  | 
  5  | import{test} from '@playwright/test'
  6  | test('navigationbetweentabs', async({browser})=>{
  7  |     let context = await browser.newContext()
  8  |     let page1 = await context.newPage()
  9  |     let page2 = await context.newPage()
  10 | 
  11 |     await page1.goto("http://www.google.com")
> 12 |     await page2.goto("http://www.facebook.com")
     |                 ^ Error: page.goto: Operation was cancelled; maybe frame was detached?
  13 |     //page1
  14 |     await page1.bringToFront()
  15 |     console.log("tab title ", await page1.title())
  16 |     //page2
  17 |     await page2.bringToFront()
  18 |     console.log("tab title ", await page2.title())
  19 |     //page
  20 |     await page1.bringToFront()
  21 |     await page1.waitForTimeout(3000)
  22 |     let ele = await page1.getByText('Gmail')
  23 |     await ele.click()
  24 |     await page1.waitForTimeout(2000)
  25 |     await page2.waitForTimeout(2000)
  26 |     await page1.close()
  27 |     await page2.close()
  28 | })
```