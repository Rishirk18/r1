# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: radassign1.spec.js >> textbox
- Location: tests\radassign1.spec.js:2:447

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#section > div > div')
    - locator resolved to <div class="row ">…</div>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> intercepts pointer events
    - retrying click action
      - waiting 100ms
    44 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> intercepts pointer events
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e7]:
        - /url: http://www.automationtesting.in
        - img "image not displaying" [ref=e8]
      - heading "Automation Demo Site" [level=1] [ref=e10]
    - insertion [ref=e12]:
      - iframe [ref=e14]:
        - generic [ref=f7e1]:
          - generic [ref=f7e3]:
            - link [ref=f7e4]:
              - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CWcJICGwaa__lPPuMk7QPhtSR6Q7Xy6meiwHglaLF8RXCt_mfkA4QASCPvrcvYOWCgIDYDqABgd-i5ULIAQKoAwHIA8kEqgT5AU_QQ2OTsZhtYc9J0q3PysMsXAeufRxLGxPI9_waVqgAX3Y4iM6Z80m0B64X3clDX1hAIzzlM2Axei-44gC1qgeRX5abyDnmNyXKNNKiKkflejJ99aFbMbOhmF5lglY3SiXmqobFklEd3tiJKm_mm_pPcckzA5C21Ie12j1m6fV4pI2DSHNo33gudY1NJklF2ARprRLLGXb7Un6OIcYe0ZHCXS6C2IRguV496K6vXH1EAzg22YjyN63bPwVMBPWMl5fXB2yOZ6uvUj2qvgsCsUg0FW9Ras6dXYms5WMVnthBaIlhjYIcqfpsBMguodv8OLTvKpUSVk2ET8AEpNqdyOQFiAWBtKDWWaAGAtgGAoAHgZfzxB2oB6nrsQKoB6fMsQKoB6jtsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgH2LaxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwGgCJ3ItwSwCALSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAGEi9_cE6WIjB8Ne-yJgDYAGxCccOBXCyE2tXgAoBmAsByAsBqg0CSU7IDQHqDRMIgY_x177ImAMVe8aEAB0GaiTtiA4J2BMMghQbGhlkZW1vLmF1dG9tYXRpb250ZXN0aW5nLmlu0BUByhYCCgD4FgGAFwGyFwQYAVAGuhcMCAE4AUIEwMu-LUgBshgJEgKxaRgCIgEA0BgB6BgBshkBN8IZAggB&gclid=EAIaIQobChMI_4nx177ImAMVe8aEAB0GaiTtEAEYASAAEgIE4_D_BwE&num=1&cid=CAQSsgIAogo4dZ3Rg0lf1ryaf2CTNQVOPW60V2Mynx6Fmn-4XpnLneS-n887epI0AGuwqz5XjOyed_d-uTFN516TVkIhrd7l_M443b1xuSTc9tcKoGH89pUk3FZGIyurC843o2rVm4akfsj561tHZu5tGqpY_keHUWJyz-PcK590ol7JLt2RqwkK8KeAjOUHSy8sVL8g7xjBaVOncb8Jrd7hn8ir4mwN4mhLk7DzShOMvZTMYXsmKSOGPBq_v5FJaSZQ6kWyJ7LeVFG2vuiUODLsYxQ5wvgstsJ3_SiaGwjau7_3WzC5ki2GS89qS5PNhjzAzxH7n_bPgGOf-N0hsBZh82JY6xhBADBwBZUS2Klz0QvWorK3TnA6JoKjKLhZ8Qjo75CwnPcPWlXqJbqJx2PB0sawdCQYAQ&sig=AOD64_1ZuTCkst5AZsJHE1UGaUk0a0tITg&rf=2&nb=2&adurl=https://testlibrary.com/iq-test/%3Fgbraid%3D0AAAABCyor4EyU_j8p8WbTweYvWmpri_5P%26utm_source%3Dgdn%26utm_medium%3Dcpc%26utm_campaign%3D24071641601%26utm_content%3D198793719076%26gad_source%3D5%26gad_campaignid%3D24071641601
            - generic [ref=f7e6]:
              - generic:
                - generic [ref=f7e7] [cursor=pointer]
                - button [ref=f7e12] [cursor=pointer]
          - iframe
    - navigation [ref=e15]:
      - generic [ref=e16]:
        - button "Toggle Navigation" [ref=e18] [cursor=pointer]
        - text:      
  - generic [ref=e24]:
    - heading "Register" [level=2] [ref=e25]
    - generic [ref=e26]:
      - generic [ref=e28]:
        - generic [ref=e29]:
          - generic [ref=e30]: Full Name*
          - textbox "First Name" [ref=e32]: Rishi
          - textbox "Last Name" [ref=e34]: M
        - generic [ref=e35]:
          - generic [ref=e36]: Address
          - textbox [ref=e38]: Coimbatore
        - generic [ref=e39]:
          - generic [ref=e40]: Email address*
          - textbox [ref=e42]: awsef@gmail.com
        - generic [ref=e43]:
          - generic [ref=e44]: Phone*
          - textbox [ref=e46]: "9087654321"
        - generic [ref=e47]:
          - generic [ref=e48]: Gender*
          - generic [ref=e49]:
            - generic [ref=e50]:
              - radio "Male" [ref=e51]
              - text: Male
            - generic [ref=e52]:
              - radio "FeMale" [ref=e53]
              - text: FeMale
        - generic [ref=e54]:
          - generic [ref=e55]: Hobbies
          - generic [ref=e56]:
            - generic [ref=e57]:
              - checkbox [ref=e58]
              - generic [ref=e59]: Cricket
            - generic [ref=e60]:
              - checkbox [ref=e61]
              - generic [ref=e62]: Movies
            - generic [ref=e63]:
              - checkbox [ref=e64]
              - generic [ref=e65]: Hockey
        - generic [ref=e66]:
          - generic [ref=e67]: Languages
          - generic [ref=e69]:
            - generic [ref=e71]:
              - text: English
              - generic [ref=e72] [cursor=pointer]
            - list [ref=e73] [cursor=pointer]:
              - listitem [ref=e74]: Arabic
              - listitem [ref=e75]: Bulgarian
              - listitem [ref=e76]: Catalan
              - listitem [ref=e77]: Croatian
              - listitem [ref=e78]: Czech
              - listitem [ref=e79]: Danish
              - listitem [ref=e80]: Dutch
              - listitem [ref=e81]: Estonian
              - listitem [ref=e82]: Filipino
              - listitem [ref=e83]: Finnish
              - listitem [ref=e84]: French
              - listitem [ref=e85]: German
              - listitem [ref=e86]: Greek
              - listitem [ref=e87]: Hebrew
              - listitem [ref=e88]: Hindi
              - listitem [ref=e89]: Hungarian
              - listitem [ref=e90]: Icelandic
              - listitem [ref=e91]: Indonesian
              - listitem [ref=e92]: Italian
              - listitem [ref=e93]: Japanese
              - listitem [ref=e94]: Korean
              - listitem [ref=e95]: Latvian
              - listitem [ref=e96]: Lithuanian
              - listitem [ref=e97]: Malay
              - listitem [ref=e98]: Norwegian
              - listitem [ref=e99]: Persian
              - listitem [ref=e100]: Polish
              - listitem [ref=e101]: Portuguese
              - listitem [ref=e102]: Romanian
              - listitem [ref=e103]: Russian
              - listitem [ref=e104]: Serbian
              - listitem [ref=e105]: Slovak
              - listitem [ref=e106]: Slovenian
              - listitem [ref=e107]: Spanish
              - listitem [ref=e108]: Swedish
              - listitem [ref=e109]: Thai
              - listitem [ref=e110]: Turkish
              - listitem [ref=e111]: Ukrainian
              - listitem [ref=e112]: Urdu
              - listitem [ref=e113]: Vietnamese
        - generic [ref=e114]:
          - generic [ref=e115]: Skills
          - combobox [ref=e117]:
            - option "Select Skills" [selected]
            - option "Adobe InDesign"
            - option "Adobe Photoshop"
            - option "Analytics"
            - option "Android"
            - option "APIs"
            - option "Art Design"
            - option "AutoCAD"
            - option "Backup Management"
            - option "C"
            - option "C++"
            - option "Certifications"
            - option "Client Server"
            - option "Client Support"
            - option "Configuration"
            - option "Content Managment"
            - option "Content Management Systems (CMS)"
            - option "Corel Draw"
            - option "Corel Word Perfect"
            - option "CSS"
            - option "Data Analytics"
            - option "Desktop Publishing"
            - option "Design"
            - option "Diagnostics"
            - option "Documentation"
            - option "End User Support"
            - option "Email"
            - option "Engineering"
            - option "Excel"
            - option "FileMaker Pro"
            - option "Fortran"
            - option "HTML"
            - option "Implementation"
            - option "Installation"
            - option "Internet"
            - option "iOS"
            - option "iPhone"
            - option "Linux"
            - option "Java"
            - option "Javascript"
            - option "Mac"
            - option "Matlab"
            - option "Maya"
            - option "Microsoft Excel"
            - option "Microsoft Office"
            - option "Microsoft Outlook"
            - option "Microsoft Publisher"
            - option "Microsoft Word"
            - option "Microsoft Visual"
            - option "Mobile"
            - option "MySQL"
            - option "Networks"
            - option "Open Source Software"
            - option "Oracle"
            - option "Perl"
            - option "PHP"
            - option "Presentations"
            - option "Processing"
            - option "Programming"
            - option "PT Modeler"
            - option "Python"
            - option "QuickBooks"
            - option "Ruby"
            - option "Shade"
            - option "Software"
            - option "Spreadsheet"
            - option "SQL"
            - option "Support"
            - option "Systems Administration"
            - option "Tech Support"
            - option "Troubleshooting"
            - option "Unix"
            - option "UI / UX"
            - option "Web Page Design"
            - option "Windows"
            - option "Word Processing"
            - option "XML"
            - option "XHTML"
        - generic [ref=e118]:
          - generic [ref=e119]: Country*
          - combobox [ref=e121]:
            - option "Select Country" [selected]
        - generic [ref=e122]:
          - generic [ref=e123]: "Select Country :"
          - generic [ref=e124]:
            - combobox [aria-hidden] [ref=e125]
            - combobox [ref=e128] [cursor=pointer]
        - generic [ref=e129]:
          - generic [ref=e130]: Date Of Birth
          - combobox [ref=e132]:
            - option "year" [selected]
            - option "1916"
            - option "1917"
            - option "1918"
            - option "1919"
            - option "1920"
            - option "1921"
            - option "1922"
            - option "1923"
            - option "1924"
            - option "1925"
            - option "1926"
            - option "1927"
            - option "1928"
            - option "1929"
            - option "1930"
            - option "1931"
            - option "1932"
            - option "1933"
            - option "1934"
            - option "1935"
            - option "1936"
            - option "1937"
            - option "1938"
            - option "1939"
            - option "1940"
            - option "1941"
            - option "1942"
            - option "1943"
            - option "1944"
            - option "1945"
            - option "1946"
            - option "1947"
            - option "1948"
            - option "1949"
            - option "1950"
            - option "1951"
            - option "1952"
            - option "1953"
            - option "1954"
            - option "1955"
            - option "1956"
            - option "1957"
            - option "1958"
            - option "1959"
            - option "1960"
            - option "1961"
            - option "1962"
            - option "1963"
            - option "1964"
            - option "1965"
            - option "1966"
            - option "1967"
            - option "1968"
            - option "1969"
            - option "1970"
            - option "1971"
            - option "1972"
            - option "1973"
            - option "1974"
            - option "1975"
            - option "1976"
            - option "1977"
            - option "1978"
            - option "1979"
            - option "1980"
            - option "1981"
            - option "1982"
            - option "1983"
            - option "1984"
            - option "1985"
            - option "1986"
            - option "1987"
            - option "1988"
            - option "1989"
            - option "1990"
            - option "1991"
            - option "1992"
            - option "1993"
            - option "1994"
            - option "1995"
            - option "1996"
            - option "1997"
            - option "1998"
            - option "1999"
            - option "2000"
            - option "2001"
            - option "2002"
            - option "2003"
            - option "2004"
            - option "2005"
            - option "2006"
            - option "2007"
            - option "2008"
            - option "2009"
            - option "2010"
            - option "2011"
            - option "2012"
            - option "2013"
            - option "2014"
            - option "2015"
          - combobox [ref=e134]:
            - option "Month" [selected]
            - option "January"
            - option "February"
            - option "March"
            - option "April"
            - option "May"
            - option "June"
            - option "July"
            - option "August"
            - option "September"
            - option "October"
            - option "November"
            - option "December"
          - combobox [ref=e136]:
            - option "Day" [selected]
            - option "1"
            - option "2"
            - option "3"
            - option "4"
            - option "5"
            - option "6"
            - option "7"
            - option "8"
            - option "9"
            - option "10"
            - option "11"
            - option "12"
            - option "13"
            - option "14"
            - option "15"
            - option "16"
            - option "17"
            - option "18"
            - option "19"
            - option "20"
            - option "21"
            - option "22"
            - option "23"
            - option "24"
            - option "25"
            - option "26"
            - option "27"
            - option "28"
            - option "29"
            - option "30"
            - option "31"
        - generic [ref=e137]:
          - generic [ref=e138]: Password
          - textbox [ref=e140]
        - generic [ref=e141]:
          - generic [ref=e142]: Confirm Password
          - textbox [ref=e144]
        - generic [ref=e145]:
          - button "Submit" [ref=e146] [cursor=pointer]
          - button "Refresh" [ref=e147] [cursor=pointer]
      - generic [ref=e148]:
        - generic [ref=e149]: Photo
        - button "Choose File" [ref=e153]
  - insertion [ref=e155]:
    - iframe [ref=e157]:
      - generic [ref=f8e5]:
        - generic [ref=f8e7]:
          - generic [ref=f8e11]:
            - button "Play video" [ref=f8e15] [cursor=pointer]
            - button "Unmute video" [ref=f8e21] [cursor=pointer]
          - generic [ref=f8e28]:
            - button "Learn more" [ref=f8e30] [cursor=pointer]
            - button "Replay" [ref=f8e32] [cursor=pointer]
        - button "Learn more" [ref=f8e41] [cursor=pointer]
  - contentinfo [ref=e158]:
    - generic [ref=e160]:
      - generic [ref=e161]:
        - text: "\"@ 2016\""
        - link "Automation Testing" [ref=e162]:
          - /url: "#"
        - text: "\"All Rights Reserved.\""
      - generic [ref=e163]:
        - link "" [ref=e164]:
          - /url: https://www.facebook.com/automationtesting2016/
        - link "" [ref=e166]:
          - /url: https://twitter.com/krishnasakinala
        - link "" [ref=e168]:
          - /url: https://www.linkedin.com/nhome/?trk=hb_signin
        - link "" [ref=e170]:
          - /url: https://plus.google.com/105286300926085335367
        - link "" [ref=e172]:
          - /url: https://www.youtube.com/channel/UCmQRa3pWM9zsB474URz8ESg
```

# Test source

```ts
  1  | import test from "@playwright/test";
> 2  | 
     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  18 |     await page.locator("#basicBootstrapForm > div:nth-child(10) > div > span > span.selection > span").click()
  19 |     await page.waitForTimeout(3000)
  20 |     //await page.locator('#select2-country-results').getByText('India',{exact:true}).click()
  21 |     await page.getByRole('treeitem',{name:'India'}).click()
  22 |     await page.waitForTimeout(3000)
  23 |     await page.close()
  24 | })
```