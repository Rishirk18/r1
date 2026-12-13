let data = '{"name":"rishi","age":50}'
console.log(data)

//convert into object
let ob = JSON.parse(data)
console.log(ob)

//object-> data
let d = JSON.stringify(ob)
console.log(d)