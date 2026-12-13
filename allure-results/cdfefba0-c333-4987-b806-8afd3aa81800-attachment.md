# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: v4.spec.js >> elementsnapshot
- Location: tests/v4.spec.js:3:1

# Error details

```
Error: A snapshot doesn't exist at /app/tests/v4.spec.js-snapshots/ele-chromium-linux.png, writing actual.
```

```
Error: expect(Buffer).toMatchSnapshot(expected) failed

  101 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: ele.png

```

# Page snapshot

```yaml
- generic [ref=e14]:
  - generic [ref=e19]:
    - banner [ref=e20]:
      - generic [ref=e26]:
        - generic [ref=e27]: Logged in on your phone?
        - generic [ref=e29]:
          - img "QR code to log in with your phone" [ref=e31]
          - generic [ref=e33]: Scan the QR code with your phone's camera and enter this code to log in.
          - generic [ref=e35]: BJD-RBS-QYJJ
    - main [ref=e38]:
      - generic [ref=e46]:
        - generic [ref=e49]:
          - img "Facebook" [ref=e52]
          - heading "Log in to Facebook" [level=2] [ref=e55]
        - generic [ref=e61]:
          - generic [ref=e65]:
            - textbox "Email address or mobile number" [active] [ref=e66]: hello
            - generic: Email address or mobile number
          - generic [ref=e70]:
            - textbox "Password" [ref=e71]
            - generic: Password
          - button "Log in" [ref=e74] [cursor=pointer]
          - link "Forgotten password?" [ref=e80] [cursor=pointer]:
            - /url: /recover/initiate/?privacy_mutation_token=eyJ0eXBlIjo1LCJjcmVhdGlvbl90aW1lIjoxNzk3MTM2NDg3fQ%3D%3D&ars=facebook_login&waterfall_id=1840e684-eecf-4354-9883-9c2894726c62
          - link "Create new account" [ref=e86] [cursor=pointer]:
            - /url: /reg/?entry_point=login
          - img "Meta logo" [ref=e91]
  - separator [ref=e99]
  - contentinfo [ref=e101]:
    - generic [ref=e105]:
      - separator [ref=e107]
      - generic [ref=e112]:
        - generic [ref=e114]:
          - generic [ref=e115]: English (UK)
          - link "தமிழ்" [ref=e119] [cursor=pointer]:
            - /url: "#"
          - link "తెలుగు" [ref=e122] [cursor=pointer]:
            - /url: "#"
          - link "ಕನ್ನಡ" [ref=e125] [cursor=pointer]:
            - /url: "#"
          - link "اردو" [ref=e128] [cursor=pointer]:
            - /url: "#"
          - link "हिन्दी" [ref=e131] [cursor=pointer]:
            - /url: "#"
          - link "മലയാളം" [ref=e134] [cursor=pointer]:
            - /url: "#"
          - link "More languages…" [ref=e137] [cursor=pointer]:
            - /url: "#"
        - list [ref=e140]:
          - listitem [ref=e141]:
            - link "Sign up" [ref=e143] [cursor=pointer]:
              - /url: https://www.facebook.com/reg/
          - listitem [ref=e144]:
            - link "Log in" [ref=e146] [cursor=pointer]:
              - /url: https://www.facebook.com/login/
          - listitem [ref=e147]:
            - link "Messenger" [ref=e149] [cursor=pointer]:
              - /url: https://l.facebook.com/l.php?u=https%3A%2F%2Fmessenger.com%2F&h=AUBByyhPj1QJYtvZbSiOpu1X0CMSeg2s1FqaBDl7L_V0s3r_zdBDkywzE0KFvurPgc_j0kBPsEFtBcOfC5fP4uji_uO7D3YfTgPjgoiOkg5nxEIoghea094H6NLSZDOr7hlvE5VCMpAGuYLUTGk7tQ
          - listitem [ref=e150]:
            - link "Facebook Lite" [ref=e152] [cursor=pointer]:
              - /url: https://www.facebook.com/lite/
          - listitem [ref=e153]:
            - link "Video" [ref=e155] [cursor=pointer]:
              - /url: https://www.facebook.com/watch/
          - listitem [ref=e156]:
            - link "Meta Pay" [ref=e158] [cursor=pointer]:
              - /url: https://l.facebook.com/l.php?u=https%3A%2F%2Fabout.meta.com%2Ftechnologies%2Fmeta-pay&h=AUBByyhPj1QJYtvZbSiOpu1X0CMSeg2s1FqaBDl7L_V0s3r_zdBDkywzE0KFvurPgc_j0kBPsEFtBcOfC5fP4uji_uO7D3YfTgPjgoiOkg5nxEIoghea094H6NLSZDOr7hlvE5VCMpAGuYLUTGk7tQ
          - listitem [ref=e159]:
            - link "Meta Store" [ref=e161] [cursor=pointer]:
              - /url: https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.meta.com%2F&h=AUBByyhPj1QJYtvZbSiOpu1X0CMSeg2s1FqaBDl7L_V0s3r_zdBDkywzE0KFvurPgc_j0kBPsEFtBcOfC5fP4uji_uO7D3YfTgPjgoiOkg5nxEIoghea094H6NLSZDOr7hlvE5VCMpAGuYLUTGk7tQ
          - listitem [ref=e162]:
            - link "Meta Quest" [ref=e164] [cursor=pointer]:
              - /url: https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.meta.com%2Fquest%2F&h=AUBByyhPj1QJYtvZbSiOpu1X0CMSeg2s1FqaBDl7L_V0s3r_zdBDkywzE0KFvurPgc_j0kBPsEFtBcOfC5fP4uji_uO7D3YfTgPjgoiOkg5nxEIoghea094H6NLSZDOr7hlvE5VCMpAGuYLUTGk7tQ
          - listitem [ref=e165]:
            - link "Ray-Ban Meta" [ref=e167] [cursor=pointer]:
              - /url: https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.meta.com%2Fai-glasses%2Fray-ban-meta%2F&h=AUBByyhPj1QJYtvZbSiOpu1X0CMSeg2s1FqaBDl7L_V0s3r_zdBDkywzE0KFvurPgc_j0kBPsEFtBcOfC5fP4uji_uO7D3YfTgPjgoiOkg5nxEIoghea094H6NLSZDOr7hlvE5VCMpAGuYLUTGk7tQ
          - listitem [ref=e168]:
            - link "Meta AI" [ref=e170] [cursor=pointer]:
              - /url: https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.meta.ai%2F&h=AUBByyhPj1QJYtvZbSiOpu1X0CMSeg2s1FqaBDl7L_V0s3r_zdBDkywzE0KFvurPgc_j0kBPsEFtBcOfC5fP4uji_uO7D3YfTgPjgoiOkg5nxEIoghea094H6NLSZDOr7hlvE5VCMpAGuYLUTGk7tQ
          - listitem [ref=e171]:
            - link "Muse" [ref=e173] [cursor=pointer]:
              - /url: https://l.facebook.com/l.php?u=https%3A%2F%2Fmuse.ai%2F&h=AUBByyhPj1QJYtvZbSiOpu1X0CMSeg2s1FqaBDl7L_V0s3r_zdBDkywzE0KFvurPgc_j0kBPsEFtBcOfC5fP4uji_uO7D3YfTgPjgoiOkg5nxEIoghea094H6NLSZDOr7hlvE5VCMpAGuYLUTGk7tQ
          - listitem [ref=e174]:
            - link "Instagram" [ref=e176] [cursor=pointer]:
              - /url: https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.instagram.com%2F&h=AUBByyhPj1QJYtvZbSiOpu1X0CMSeg2s1FqaBDl7L_V0s3r_zdBDkywzE0KFvurPgc_j0kBPsEFtBcOfC5fP4uji_uO7D3YfTgPjgoiOkg5nxEIoghea094H6NLSZDOr7hlvE5VCMpAGuYLUTGk7tQ
          - listitem [ref=e177]:
            - link "Threads" [ref=e179] [cursor=pointer]:
              - /url: https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.threads.com%2F&h=AUBByyhPj1QJYtvZbSiOpu1X0CMSeg2s1FqaBDl7L_V0s3r_zdBDkywzE0KFvurPgc_j0kBPsEFtBcOfC5fP4uji_uO7D3YfTgPjgoiOkg5nxEIoghea094H6NLSZDOr7hlvE5VCMpAGuYLUTGk7tQ
          - listitem [ref=e180]:
            - link "Privacy Policy" [ref=e182] [cursor=pointer]:
              - /url: https://www.facebook.com/privacy/policy/?entry_point=facebook_page_footer
          - listitem [ref=e183]:
            - link "Privacy Centre" [ref=e185] [cursor=pointer]:
              - /url: https://www.facebook.com/privacy/center/?entry_point=facebook_page_footer
          - listitem [ref=e186]:
            - link "About" [ref=e188] [cursor=pointer]:
              - /url: https://www.facebook.com/about/
          - listitem [ref=e189]:
            - link "Create ad" [ref=e191] [cursor=pointer]:
              - /url: https://www.facebook.com/ad_campaign/landing.php?placement=pflo&campaign_id=402047449186&nav_source=unknown&extra_1=auto
          - listitem [ref=e192]:
            - link "Create Page" [ref=e194] [cursor=pointer]:
              - /url: https://www.facebook.com/pages/create/?ref_type=site_footer
          - listitem [ref=e195]:
            - link "Developers" [ref=e197] [cursor=pointer]:
              - /url: https://developers.facebook.com/?ref=pf
          - listitem [ref=e198]:
            - link "Careers" [ref=e200] [cursor=pointer]:
              - /url: https://www.facebook.com/careers/?ref=pf
          - listitem [ref=e201]:
            - link "Cookies" [ref=e203] [cursor=pointer]:
              - /url: https://www.facebook.com/policies/cookies/
          - listitem [ref=e204]:
            - link "AdChoices" [ref=e206] [cursor=pointer]:
              - /url: https://www.facebook.com/help/568137493302217
          - listitem [ref=e207]:
            - link "Terms" [ref=e209] [cursor=pointer]:
              - /url: https://www.facebook.com/policies?ref=pf
          - listitem [ref=e210]:
            - link "Help" [ref=e212] [cursor=pointer]:
              - /url: https://www.facebook.com/help/?ref=pf
          - listitem [ref=e213]:
            - link "Contact uploading and non-users" [ref=e215] [cursor=pointer]:
              - /url: https://www.facebook.com/help/637205020878504
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | 
  3  | test('elementsnapshot', async({page})=>{
  4  |     await page.goto("http://www.facebook.com")
  5  |     await page.waitForTimeout(2000)
  6  |     let e = await page.locator("//*[@id='_R_1h6kqtmappb6amH1_']")
  7  |     await expect(e).toHaveScreenshot('ele.png')
  8  |     await e.fill("hello")
  9  |     await page.waitForTimeout(2000)
> 10 |     expect(await e.screenshot()).toMatchSnapshot('ele.png')
     |                                  ^ Error: expect(Buffer).toMatchSnapshot(expected) failed
  11 |     await page.waitForTimeout(2000)
  12 | })
```