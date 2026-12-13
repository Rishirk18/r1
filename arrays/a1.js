/*
array: collection of values under same name
index based
let arrayname=[val1..valn] 
*/

let a = ["hi",3,4.5,"bye"]
console.log(a)
console.log(a.indexOf('bye'))
console.log(a[0])

//add

//push
a.push("goodnight")
console.log(a)

//unshift
a.unshift("goodnight")
console.log(a)

//splice
a.splice(1,0,"good")  // index, starting index, value
console.log(a)

//delete

//pop
a.pop()
console.log(a)

//shift
a.shift()
console.log(a)

//delete
delete a[0]
console.log(a)

//change
a[0] = "welcome"
console.log(a)



let b = ["Rishi",27,"Coimbatore"]
console.log(b)
console.log(b.indexOf('Coimbatore'))
console.log(b[0])


//push
b.push("Blue")
console.log(b)

//unshift
b.unshift(18)
console.log(b)


//pop
b.pop()
console.log(b)

//shift
b.shift()
console.log(b)

//for in

for(let index in b)
{
    console.log(b[index])
}
