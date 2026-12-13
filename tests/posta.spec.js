import {test,expect} from '@playwright/test'
test('postcall with token authentication', async({request})=>{
let start= Date.now()
let d={
    "username" : "admin",
    "password" : "password123"
}
   let res=await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"}, data:d})
   let end= Date.now()
   console.log("response time is ",(end-start))
   //response time validation 
   expect((end-start)).toBeLessThan(3000)
   //body
   console.log(await res.body())
   //json
  let content= await res.json()
  console.log(content)
  //response schema validation
   console.log("TOKEN "+ await content.token)
   expect(content.token).not.toBeNull()
//headers
 console.log(await res.headersArray())
//status code
let code=await res.status()
console.log("status code is ", code)
expect(code).toBe(200)
//status text 
let text= await res.statusText()
console.log("status text is ", text)
expect(text).toBe("OK")
})