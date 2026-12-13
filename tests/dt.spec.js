//datadriven testing
import {test} from '@playwright/test'

let logindata = require('./logindata.json')
//for each loop

logindata.forEach(function(data)
{
    test('Login test with '+ data.username + 'and' + data.password,
        async function({page})
        {
            await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
            await page.getByPlaceholder("Username").fill(data.username)
            await page.getByPlaceholder("Password").fill(data.password)

            await page.getByRole('button',{name:'Login'}).click()
            if(data.result==='success')
            {
                console.log("passed")
            }
            else
            {
                console.log("failed")
            }
        }
    )
})