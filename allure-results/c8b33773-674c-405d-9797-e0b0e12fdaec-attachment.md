# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cd.spec.js >> test
- Location: tests\cd.spec.js:2:194

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Store' })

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
          - /url: https://www.google.com/webhp?sca_esv=eddda7d15192c919&output=search&tbm=isch&tbo=u&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q0tQDKAF6BAgBEAQ
      - link "Notificaciones" [ref=e12]:
        - /url: https://iga.google.com/url?url=googleapp://notification-center?min-version%3D253&ifl=https://www.google.com/search/notifications&ct=ios.now.n.mw.inbox.signout.safari.hp&utm_campaign=ios.now.n.mw.inbox.signout.safari.hp&utm_source=ios.now.n.mw.inbox.signout.safari.hp&utm_medium=ios.now.n.mw.inbox.signout.safari.hp&hl=es-IN
      - generic [ref=e20]:
        - button "Aplicaciones de Google" [ref=e24] [cursor=pointer]
        - link "Iniciar sesión" [ref=e28]:
          - /url: https://accounts.google.com/ServiceLogin?hl=es&passive=true&continue=https://www.google.com/%3Fnoiga%3D1&ec=GAZAmgQ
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
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=en&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAh
            - link "हिन्दी" [ref=e76]:
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=hi&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAi
            - link "বাংলা" [ref=e77]:
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=bn&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAj
            - link "తెలుగు" [ref=e78]:
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=te&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAk
            - link "मराठी" [ref=e79]:
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=mr&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAl
            - link "தமிழ்" [ref=e80]:
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=ta&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAm
            - link "ગુજરાતી" [ref=e81]:
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=gu&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAn
            - link "ಕನ್ನಡ" [ref=e82]:
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=kn&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAo
            - link "മലയാളം" [ref=e83]:
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=ml&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAp
            - link "ਪੰਜਾਬੀ" [ref=e84]:
              - /url: https://www.google.com/setprefs?sig=0_cvJ4V9t17M6YUQ6ztOh1aQ9BBNw%3D&hl=pa&source=homepage&sa=X&ved=2ahUKEwiJ69DRvsiYAxUpyqACHdUsDS4Q2ZgBegQIARAq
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
  1 | import { test, expect } from '@playwright/test';
> 2 | 
    |                                                                                                                                                                                                                                                                                                                                                                                                          ^ Error: locator.click: Test timeout of 30000ms exceeded.
  3 | test('test', async ({ page }) => {
  4 |   await page.goto('https://www.google.com/?zx=1796805072174');
  5 |   await page.getByRole('link', { name: 'Store' }).click();
  6 |   await page.locator('[data-test="nav-links"]').getByRole('link', { name: 'Phones' }).click();
  7 | });
```