import {test} from '@playwright/test'
import fs from "fs"
test('file download ', async({browser})=>{
    //const browser = await chromium.launch()
    const context = await browser.newContext({
        acceptDownloads: true
    });
    const page = await context.newPage();
    await page.goto('https://demoqa.com/upload-download');
    // Create download folder
    if (!fs.existsSync('./downloads')) {
        fs.mkdirSync('./downloads');
    }

   // Start waiting for download
    const downloadPromise = page.waitForEvent('download');
    // Click download button
    await page.locator('#downloadButton').click();
 
    // Wait for download to complete
    const download = await downloadPromise;
    // Get file name
    const fileName = download.suggestedFilename();
    console.log('Downloaded file:', fileName);
    // Save file
    await download.saveAs('./downloads/' + fileName);
    console.log('File downloaded successfully!');
    await browser.close();
})