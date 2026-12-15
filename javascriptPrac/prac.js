//printing statement

const { error } = require("node:console")

/*console.log("hello")
console.log(564876)
console.log(87.657)
console.log('r')
console.log('@%^#*&*@^!@!@#!')
*/

//variables

/*let nam = "rishi"
let age = 27
console.log("Name is", nam)
console.log("Age is", age)

const a=270
const b='roar'
console.log(a)
console.log(b)
//b='re'
*/

//loops

//if

/*let a=20
let b=17
if(a>b)
{
    console.log("a is bigger")
}
else
{
    console.log("b is bigger")
}
*/

//nestedif

/*let a1=76
let b1=34
let c1=65
if(a1>b1 && a1>c1)
{
    console.log("a1 is bigger")
}
else if(b1>a1 && b1>c1)
{
    console.log("b1 is bigger")
}
else
{
    console.log("c1 is bigger")
}
*/

//for loop

/*let a2=20
for(let l1=2;l1<=20;l1++)
{
    console.log(l1)
}
*/

//while loop

/*let b2=30
while(b2>=3)
{
    console.log(b2)
    b2=b2-3
}
*/

//dowhile

/*let a3=60
do{
    console.log(a3)
    a3=a3-6
}while(a3>=6)
*/

//switch

/*let b3 = "Shark"
switch(b3)
{
    case "Dolphin": 
    console.log("cute")
    break;
    case "Shark":
    console.log("sharp")
    break;
    default:
    console.log("No match")
    break;
}
*/

//functions

/*function game1()
{
    let g1="God of War"
    console.log("The game is", g1)
}

game1()

function point(p1,p2)
{
    let point1 = p1
    let point2 = p2
    console.log("Points are", point1, point2)
}

point(21,13)


function score(s1,s2)
{
    let score1 = s1
    let score2 = s2
    return [score1,score2]
}

console.log("Scores are", score(20,11))
*/

//array

/*let arr=["fish","dog",2,5.7,"cat"]
console.log(arr)
console.log(arr.indexOf("cat"))
console.log(arr[0])

arr.push("horse")
console.log(arr)

arr.unshift("goat")
console.log(arr)

arr.splice(2,0,"cow")
console.log(arr)


delete(arr[2])
console.log(arr)

arr.shift()
console.log(arr)

arr.pop()
console.log(arr)

for(let index in arr){
    console.log(arr[index])
}

for(let ele of arr)
{
    console.log(ele)
}

arr.forEach((element)=>{
    console.log(element)
})


let ar = [3,4,5,6,7]
function odd(value)
{
    return value%2!=0
}

let od = ar.filter(odd)
console.log(od)

function add(val)
{
    return val*2
}
let ad = ar.map(add)
console.log(ad)

*/

//object

/*let det={
    name1: "Rishi",
    age1: 27,
    address: "Coimbatore",
    addition: function(){
        let r1 = 23
        let r2 = 45
        return r1+r2
    },
    sub: function(){
        let t1 = 35
        let t2 = 67
        console.log(t2-t1)
    }
}

console.log(det.name1)
console.log(det.age1)
console.log(det.address)
console.log(det.addition())
det.sub()

//destructuring

let details={
    fname: "Rk",
    lname: "Vk"
}

let{fname, lname}=details
console.log(fname)
console.log(lname)
*/

//JSON Handling

/*
let data = '{"name":"rishi","age":50}'
console.log(data)

//convert into object
let ob = JSON.parse(data)
console.log(ob)

//object-> data
let d = JSON.stringify(ob)
console.log(d)
*/

//async
/*
async function f1() {
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let num = Math.random
            if(num>0.5){
                resolve("bigger")
            }
            else{
                reject(new Error('invalid value'))
            }
        },4000)
    })
}

async function g1() {
    try{
    let result = await f1()
    console.log(result)
    }
    catch(error)
    {
        console.log(error)
    }
}

g1()


let p = new promise((resolve, reject)=>{
    setTimeout(()=>{
        let n1= 50
        if(n1>25){
            resolve("pass")
        }
        else{
            reject("fail")
        }
    },4000)
})
p.then((result)=>{console.log(result)})
.catch((error)=>{console.log(error)})
*/