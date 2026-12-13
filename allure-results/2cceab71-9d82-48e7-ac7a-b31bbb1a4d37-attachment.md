# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hooks.spec.js >> clicking
- Location: tests/hooks.spec.js:28:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText('Gmail')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - button "Menú principal" [ref=e4]
      - generic [ref=e8]:
        - generic [ref=e9]: Todo
        - link "Imágenes" [ref=e10]:
          - /url: https://www.google.com/webhp?sca_esv=3c13bd68a01f4392&output=search&tbm=isch&tbo=u&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q0tQDKAF6BAgBEAQ
      - link "Notificaciones" [ref=e12]:
        - /url: https://iga.google.com/url?url=googleapp://notification-center?min-version%3D253&ifl=https://www.google.com/search/notifications&ct=ios.now.n.mw.inbox.signout.safari.hp&utm_campaign=ios.now.n.mw.inbox.signout.safari.hp&utm_source=ios.now.n.mw.inbox.signout.safari.hp&utm_medium=ios.now.n.mw.inbox.signout.safari.hp&hl=es-IN
      - generic [ref=e20]:
        - button "Aplicaciones de Google" [ref=e24] [cursor=pointer]
        - link "Iniciar sesión" [ref=e28]:
          - /url: https://accounts.google.com/ServiceLogin?hl=es&passive=true&continue=https://www.google.com/%3Fgws_rd%3Dssl%26noiga%3D1&ec=GAZAmgQ
    - generic [ref=e29]:
      - img "Google" [ref=e31]
      - generic [ref=e38]:
        - search [ref=e40]:
          - generic [ref=e43]:
            - button "Añade archivos y herramientas o selecciona un modelo" [ref=e47]
            - generic [ref=e51]:
              - combobox "Buscar con Google" [ref=e53]
              - generic [ref=e54]:
                - link "Buscar con IA" [ref=e55] [cursor=pointer]
                - generic [ref=e60]:
                  - button [ref=e61] [cursor=pointer]:
                    - img "Búsqueda por voz" [ref=e63]
                  - button "Haz búsquedas usando tu cámara o tus fotos" [ref=e66] [cursor=pointer]
        - generic [ref=e72]:
          - generic [ref=e73]: "Ofrecido por Google en:"
          - generic [ref=e74]:
            - link "English" [ref=e75]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=en&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAh
            - link "हिन्दी" [ref=e76]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=hi&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAi
            - link "বাংলা" [ref=e77]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=bn&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAj
            - link "తెలుగు" [ref=e78]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=te&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAk
            - link "मराठी" [ref=e79]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=mr&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAl
            - link "தமிழ்" [ref=e80]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=ta&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAm
            - link "ગુજરાતી" [ref=e81]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=gu&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAn
            - link "ಕನ್ನಡ" [ref=e82]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=kn&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAo
            - link "മലയാളം" [ref=e83]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=ml&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAp
            - link "ਪੰਜਾਬੀ" [ref=e84]:
              - /url: https://www.google.com/setprefs?sig=0_4XGppcySNTKNa9qJuuBmEclUo3g%3D&hl=pa&source=homepage&sa=X&ved=2ahUKEwjl5ICex8-YAxUVoGMGHbxIFU8Q2ZgBegQIARAq
        - generic:
          - generic:
            - list
    - contentinfo [ref=e85]:
      - generic [ref=e88]:
        - generic [ref=e89]: India
        - generic [ref=e91]:
          - 'link "Tema oscuro: desactivado" [ref=e92]':
            - /url: "#"
          - button "Configuración" [ref=e94] [cursor=pointer]
          - link "Privacidad" [ref=e96]:
            - /url: https://policies.google.com/privacy?hl=es-IN&fg=1
          - link "Términos" [ref=e97]:
            - /url: https://policies.google.com/terms?hl=es-IN&fg=1
  - generic [ref=e98]:
    - generic [ref=e100]:
      - link "Cómo funciona la Búsqueda" [ref=e101]:
        - /url: https://google.com/search/howsearchworks/?fg=1
      - link "Sobre Google" [ref=e102]:
        - /url: https://about.google/?utm_source=google-IN&utm_medium=referral&utm_campaign=hp-footer&fg=1
    - generic [ref=e104]:
      - link "Publicidad" [ref=e105]:
        - /url: https://www.google.com/intl/es_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
      - link "Empresa" [ref=e106]:
        - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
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
  17 |     await page.close()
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
> 31 |     await w.click()
     |             ^ Error: locator.click: Target page, context or browser has been closed
  32 |     await page.waitForTimeout(3000)
  33 | })
```