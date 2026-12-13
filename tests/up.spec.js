import {test} from '@playwright/test'

test('uploading file', async({page})=>{
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
    await page.locator("#filesToUpload").setInputFiles(["C:\\Users\\admin\\Desktop\\Rishikesh_M-OMP-Testcases.xlsx"])
    await page.waitForTimeout(3000)
    await page.close()
})