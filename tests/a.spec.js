import {test,expect} from '@playwright/test'

//assertion: compare actual result with obtained result

test('first test case', async()=>{
    //expect(10).toBe(10)
    //expect(20).not.toBe(10)
    //expect("rishi").toContain("shi")
    //expect(3>2).toBeTruthy()
    //expect(3).toBeGreaterThan(1)
    expect("rishi".includes("shi")).toBeTruthy()
})