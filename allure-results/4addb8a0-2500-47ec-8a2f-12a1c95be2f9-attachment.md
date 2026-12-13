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
    13 × locator resolved to <html lang="es-IN">…</html>
       - unexpected value "Google"

```

```yaml
- banner:
  - button "Menú principal"
  - text: Todo
  - link "Imágenes":
    - /url: https://www.google.com/webhp?sca_esv=eddda7d15192c919&output=search&tbm=isch&tbo=u&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ0tQDKAF6BAgBEAQ
  - link "Notificaciones":
    - /url: https://iga.google.com/url?url=googleapp://notification-center?min-version%3D253&ifl=https://www.google.com/search/notifications&ct=ios.now.n.mw.inbox.signout.safari.hp&utm_campaign=ios.now.n.mw.inbox.signout.safari.hp&utm_source=ios.now.n.mw.inbox.signout.safari.hp&utm_medium=ios.now.n.mw.inbox.signout.safari.hp&hl=es-IN
  - button "Aplicaciones de Google"
  - link "Iniciar sesión":
    - /url: https://accounts.google.com/ServiceLogin?hl=es&passive=true&continue=https://www.google.com/%3Fgws_rd%3Dssl%26noiga%3D1&ec=GAZAmgQ
- img "Google"
- search:
  - button "Añade archivos y herramientas o selecciona un modelo"
  - combobox "Buscar con Google"
  - link "Buscar con IA"
  - button "Búsqueda por voz":
    - img "Búsqueda por voz"
  - button "Haz búsquedas usando tu cámara o tus fotos"
- text: "Ofrecido por Google en:"
- link "English":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=en&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAh
- link "हिन्दी":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=hi&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAi
- link "বাংলা":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=bn&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAj
- link "తెలుగు":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=te&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAk
- link "मराठी":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=mr&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAl
- link "தமிழ்":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=ta&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAm
- link "ગુજરાતી":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=gu&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAn
- link "ಕನ್ನಡ":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=kn&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAo
- link "മലയാളം":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=ml&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAp
- link "ਪੰਜਾਬੀ":
  - /url: https://www.google.com/setprefs?sig=0__q0pziP-ge_XRVhFwhlPuJORdM4%3D&hl=pa&source=homepage&sa=X&ved=2ahUKEwjvzYHXvsiYAxWCcGwGHTD0LOEQ2ZgBegQIARAq
- list
- contentinfo:
  - text: India
  - 'link "Tema oscuro: desactivado"':
    - /url: "#"
  - button "Configuración"
  - link "Privacidad":
    - /url: https://policies.google.com/privacy?hl=es-IN&fg=1
  - link "Términos":
    - /url: https://policies.google.com/terms?hl=es-IN&fg=1
- link "Cómo funciona la Búsqueda":
  - /url: https://google.com/search/howsearchworks/?fg=1
- link "Sobre Google":
  - /url: https://about.google/?utm_source=google-IN&utm_medium=referral&utm_campaign=hp-footer&fg=1
- link "Publicidad":
  - /url: https://www.google.com/intl/es_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
- link "Empresa":
  - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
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