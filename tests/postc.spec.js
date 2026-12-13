import {test,expect} from '@playwright/test'
import fs from "fs"
test('postcall with booking', async({request})=>{
let start= Date.now()

let d = fs.readFileSync('./tests/booking.json')
   let res=await request.post("https://restful-booker.herokuapp.com/booking",{headers:{"Content-Type":"application/json"}, data:d})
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
   console.log(await content.bookingid)
   expect(content.bookingid).not.toBeNull()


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