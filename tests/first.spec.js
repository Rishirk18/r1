//npm init
//npm install @playwright/test
//npx playwright install
//npm init playwright@latest
//npx playwright codegen
//npx playwright codegen http://www.google.com -o ./tests/filename.spec.js
//npm install -D allure-playwright - to generate allure report
//npx allure serve allure-results - to view allure report
//code coverage metrics dependencies
//npm install --save-dev nyc
//npm install --save-dev istanbul-lib-coverage

import {test} from '@playwright/test'

//const{test}=require('@playwright/test')

//test('description', async()=>{})

test('first test case', async()=>{
    console.log("tc1")
})

test('second test case', async function()
{
    console.log("tc2")
})

//to run : npx playwright test filename.spec.js
//to generate report: npx playwright test filename.spec.js --reporter=html
//to view the report: npx playwright show-report



//skip
//skip with a condition
//only
//fixme
//fail: expecting a test case to be a failure

test.skip('third test case', async()=>{
    console.log("tc1")
})

test('fourth test case', async function()
{
    test.skip(3>1)
    console.log("tc2")
})

//test.only('fifth test case', async()=>{
//    console.log("tc1")
//})

test.fixme('sixth test case', async()=>{
    console.log("tc1")
})

test.fail('seventh test case', async()=>{
    console.log("tc1")
})

//test.fail()
    //timeout: 30s
    //slow: 90s (triple the timeout)

test('eighth test case', async()=>{
    
    test.slow()
    console.log("tc1")
})

//grouping

test.describe('ONE',()=>{
    test('first test case', async()=>{
        console.log("tc1")
    })

    test('second test case', async function(){
        console.log("tc2")
    })
})

test.describe('TWO',()=>{
    test('third test case', async function(){
        console.log("tc3")
    })
})

//tagging
//npx playwright test --grep "@tagname"
//npx playwright test --grep-invert "@tagname"

test.describe('ONE',()=>{
    test('first test case@java', async()=>{
        console.log("tc1")
    })

    test('second test case@script', async function(){
        console.log("tc2")
    })
})