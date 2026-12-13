import{test,expect} from '@playwright/test'

test('getcall validation', async({request})=>{
    let start = Date.now()
    let res = await request.get("https://jsonplaceholder.typicode.com/posts/1")
    let end = Date.now()
    console.log("response time is ", (end-start))
    //response time validation
    expect((end-start)).toBeLessThan(3000)
    //body
    console.log(await res.body())
    //json
    let content = await res.json()
    console.log(content)
    //response schema validation
    expect(content).toHaveProperty('userId')
    expect(content).toHaveProperty('id')
    expect(content).toHaveProperty('title')
    expect(content).toHaveProperty('body')
    expect(content.userId).not.toBeNull()
    expect(content.id).not.toBeNull()
    expect(content.id).toBe(1)
    //headers
    console.log(await res.headersArray())
    //status code
    let code = await res.status()
    console.log("status code is ",code)
    expect(code).toBe(200)
    //status text
    let text = await res.statusText()
    console.log("status text is ", text)
    expect(text).toBe("OK")
})