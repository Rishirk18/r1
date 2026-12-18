import {test} from '@playwright/test'

test.skip('first test', async()=>{
    console.log("First test")
})

test('second test', async function(){
    test.skip(2>1)
    console.log("second test")
})

test.describe('ONE',()=>{
    test('third test', async()=>{
        console.log("third test")
    })
    test('fourth test', async()=>{
        console.log("fourth test")
    })
})

test.describe('TWO', ()=>{
    test('fifth test', async()=>{
        console.log("fifth test")
    })
})

test('sixth test@play', async()=>{
    console.log("sixth test")
})

